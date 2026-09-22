import { ArticleShell, H2, CodeBlock, Quote } from "@/components/blog/article-shell";
import { getPost } from "@/lib/blog";
import { SITE } from "@/lib/site";

export function PostArchitectureOfFiveNines() {
  const post = getPost("architecture-of-five-nines")!;
  return (
    <ArticleShell post={post}>
      <p>
        A deployment platform&apos;s job is, at the limit, fairly narrow: turn a git push into a
        running process behind TLS, and don&apos;t lose state along the way. The interesting
        question is what happens when something goes wrong at any of the dozen-or-so layers
        between &ldquo;push&rdquo; and &ldquo;running&rdquo;. This post walks through the
        invariants we made load-bearing, and why.
      </p>

      <H2>The big-picture topology</H2>

      <p>The platform is split into three concentric perimeters:</p>

      <ul className="list-disc pl-6 flex flex-col gap-2 my-2">
        <li>
          <strong className="text-[var(--color-text)]">Public.</strong> The Next.js marketing
          site you&apos;re reading. Runs on a separate origin from anything that holds customer
          data.
        </li>
        <li>
          <strong className="text-[var(--color-text)]">Customer-facing private.</strong> The
          Next.js dashboard at <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">{SITE.appHost}</code>.
          Talks only to the API over mTLS on the private network.
        </li>
        <li>
          <strong className="text-[var(--color-text)]">Internal-only.</strong> The NestJS API
          and its workers, the Postgres primary, Redis, the deploy engine, the metering engine,
          and the object store for backups and invoices.
        </li>
      </ul>

      <p>
        Public is allowed to talk to nothing internal. The dashboard is allowed to talk to the
        API. The API is allowed to talk to Postgres, Redis, the deploy engine, and (only at
        deploy time) the customer&apos;s container. The deploy engine — which is the only
        component that runs untrusted customer code — is firewalled away from Postgres, Redis,
        the API, and the metering engine.
      </p>

      <H2>The deploy-engine boundary</H2>

      <p>
        The single highest-blast-radius component in any PaaS is the thing that actually runs
        customer containers. We treat ours as untrusted. Concretely, that means:
      </p>

      <ul className="list-disc pl-6 flex flex-col gap-1.5 my-2">
        <li>The deploy engine cannot reach Postgres or Redis from its network namespace.</li>
        <li>It cannot reach the API or the metering engine&apos;s admin port.</li>
        <li>It does not hold the master encryption key. Ever.</li>
        <li>
          When a customer secret is needed at deploy time, the API decrypts it briefly inside
          its own process, pushes the plaintext to the deploy engine over an authenticated
          channel, and forgets it.
        </li>
      </ul>

      <Quote>
        A complete compromise of the deploy engine should still not give the attacker the
        master encryption key, the audit log, or the billing data.
      </Quote>

      <H2>Master-key isolation</H2>

      <p>
        Customer environment variables are encrypted with AES-256-GCM. The DEK (data encryption
        key) for each variable is derived via HKDF from a per-organisation subkey. The
        organisation subkey is, in turn, derived from a master key that lives only in the
        NestJS API&apos;s environment.
      </p>

      <p>
        The master key never reaches the build host. It never reaches the deploy engine. It
        never lands in a log line; the logger has an explicit redaction list and the env-var
        validator at boot refuses to start if it&apos;s missing or the wrong length.
      </p>

      <CodeBlock lang="typescript">{`// crypto/encrypt.ts
export function encryptForOrg(orgId: OrgId, plaintext: string): EncryptedBlob {
  const subkey = hkdfSubkey(masterKey(), orgId);     // derived once per org
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', subkey, iv);
  const ct = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return { iv, ct, tag };  // never the subkey, never the master
}`}</CodeBlock>

      <H2>mTLS service mesh</H2>

      <p>
        Inside the private network, services talk over mutually-authenticated TLS. Every
        internal service is issued a short-lived certificate by our internal CA. A service
        without a valid certificate cannot reach the API, even from inside the network.
      </p>

      <p>
        This means a hypothetical &ldquo;exec into the metering engine container and curl the
        API&rdquo; attack doesn&apos;t work — the metering engine&apos;s certificate is scoped
        to the metering paths only. We treat lateral movement inside the perimeter as the
        likely real-world case, and we close the doors that allow it.
      </p>

      <H2>The audit-log invariant</H2>

      <p>
        Every mutating API call writes one row to an append-only audit table. Read paths are
        not logged. The row records:
      </p>

      <CodeBlock lang="typescript">{`type AuditRow = {
  id: bigint;
  ts: Date;
  actor: { kind: 'user' | 'apikey' | 'system'; id: string };
  orgId: OrgId;
  action: string;          // e.g. 'project.create', 'env.set'
  resource: string;        // e.g. 'project:abc123'
  payloadHash: string;     // SHA-256 of the request body
  result: 'ok' | 'error';
  errorCode?: string;
};`}</CodeBlock>

      <p>
        The audit middleware sits in the NestJS request pipeline ahead of the controllers; if
        it can&apos;t persist the row, the request returns 500 before any mutation runs. This
        is enforced by code review and an architectural ESLint rule that flags any NestJS
        controller method that doesn&apos;t go through the middleware path.
      </p>

      <H2>Saga compensation in the deploy flow</H2>

      <p>
        The createApp flow touches several systems in sequence: Postgres (insert the project
        row), the deploy engine (create the app), Cloudflare (provision DNS), the metering
        engine (register the meter). Any of those steps can fail. We don&apos;t use distributed
        transactions; we use sagas with compensating actions.
      </p>

      <p>
        Concretely, every step records a forward-and-compensation pair. If a later step fails,
        we run the compensations in reverse — including a deleteApp call against the deploy
        engine. The orphan reconciler is a backstop, not a substitute: it scans every five
        minutes for resources that exist in one system but not another and warns or repairs.
      </p>

      <H2>Backups, encryption, and recovery</H2>

      <p>
        Every customer Postgres database produces a nightly{" "}
        <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">pg_dump</code>. The dump is
        encrypted with <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">age</code>{" "}
        (X25519 + ChaCha20-Poly1305) before it leaves the database host, and then uploaded to
        object storage. The object store never sees plaintext.
      </p>

      <p>
        Continuous WAL archiving complements the nightly dump on Pro+: we can roll forward to
        any point in time between the most recent dump and the present. We test this monthly by
        restoring a representative subset of customer backups to a sandboxed environment and
        verifying schema and a couple of tables&apos; row counts.
      </p>

      <H2>What this buys</H2>

      <p>
        The headline number on our SLA page is 99.9% on Hobby and 99.95% on Pro. The
        99.999% in this post&apos;s title is the design target, not the contractual guarantee:
        the architecture is built so that the failure modes that actually land in production
        are usually customer-isolated (one org affected) rather than platform-wide.
      </p>

      <p>
        Five-nines availability is the byproduct of getting four invariants right: master keys
        stay isolated; webhook signatures get verified before parsing; every mutation lands in
        the audit log; sagas always compensate. The rest is reliability engineering — the
        usual mix of health checks, automated rollbacks, and retry budgets that any modern
        platform runs.
      </p>

      <p>
        We&apos;re early. The architecture is years ahead of the customer base. That gap is
        where we&apos;d like to live for the next phase.
      </p>
    </ArticleShell>
  );
}
