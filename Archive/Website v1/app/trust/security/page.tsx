import { DocumentShell, DocSection } from "@/components/layouts/document-shell";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Security architecture",
  description:
    "How Optivian protects your code, deploys, secrets, and customer data. Encryption, mTLS, audit logs, key isolation, and vulnerability management.",
  path: "/trust/security/",
});

const toc = [
  { id: "overview", label: "Overview" },
  { id: "perimeter", label: "Network perimeter" },
  { id: "data-at-rest", label: "Data at rest" },
  { id: "data-in-transit", label: "Data in transit" },
  { id: "secrets", label: "Customer secrets" },
  { id: "auth", label: "Authentication" },
  { id: "audit", label: "Audit logging" },
  { id: "vuln", label: "Vulnerability management" },
  { id: "ops", label: "Operational security" },
  { id: "incidents", label: "Incident response" },
];

export default function SecurityPage() {
  return (
    <DocumentShell
      eyebrow="Trust"
      title="Security architecture"
      lead="A practical, honest description of how Optivian protects your code and your customers&rsquo; data. No marketing fog."
      lastUpdated="2026-05-09"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Trust", path: "/trust/" },
        { name: "Security", path: "/trust/security/" },
      ]}
      toc={toc}
    >
      <DocSection id="overview" title="Overview">
        <p>
          Optivian is the system of record for your deploys, your customer environment
          variables, your custom domains, and your billing. The architecture below describes
          what protects each of those things and how the layers fail safely.
        </p>
        <p>
          Two principles run through everything we do: <strong>isolate the master keys</strong>{" "}
          (they never touch the build host or the customer-controlled container) and{" "}
          <strong>audit every mutation</strong> (we can prove what happened, when, and by whom).
        </p>
      </DocSection>

      <DocSection id="perimeter" title="Network perimeter">
        <p>
          The marketing site (this domain) is fully public, served over HTTPS only, and has no
          access to customer data. The application — where your projects, deploys and billing
          live — runs on a private network. The only way in from the public internet is through
          a reverse proxy that terminates TLS and forwards to the API gateway.
        </p>
        <p>
          Inside the private network, services communicate over mutually-authenticated TLS
          (mTLS). Each internal service is issued a short-lived certificate by our internal CA;
          a service without a valid certificate cannot reach the API or the database, even from
          inside the network.
        </p>
      </DocSection>

      <DocSection id="data-at-rest" title="Data at rest">
        <p>
          Customer data is stored on encrypted volumes. Our managed Postgres and Redis run on
          encrypted block storage; customer Postgres backups are AES-256 encrypted with{" "}
          <code className="px-1.5 py-0.5 rounded-[6px] bg-[var(--color-panel-3)] text-[var(--color-text)] font-mono text-[12.5px]">age</code>{" "}
          before being uploaded to off-site object storage. The encryption keys live only in
          our key-management envelope; the storage provider never sees plaintext.
        </p>
        <p>
          Encrypted environment variables use a per-organisation HKDF subkey derived from a
          master key that is never present on the build host. The plaintext is reconstructed
          briefly inside the API process at deploy time, pushed to the deploy engine over an
          authenticated channel, and discarded.
        </p>
      </DocSection>

      <DocSection id="data-in-transit" title="Data in transit">
        <p>
          Public traffic is HTTPS-only, served via TLS 1.3 with modern cipher suites. HSTS is
          enabled with a one-year max-age. Internal traffic between services is mTLS-encrypted;
          there are no plaintext bearer-only channels inside the private network.
        </p>
        <p>
          Webhooks from third parties (GitHub, Razorpay, AWS SES) and our metering system are
          HMAC-verified on the raw request body before any database read or parser runs. A failed
          verification returns 401 with no further processing.
        </p>
      </DocSection>

      <DocSection id="secrets" title="Customer secrets">
        <p>
          When you set an environment variable, the API encrypts it with AES-256-GCM using a
          key derived from your organisation&apos;s subkey. The encrypted blob is what lives in
          the database. The deploy engine itself never sees the master key; we issue it the
          decrypted value only at deploy time, scoped to that single deploy, and revoke
          immediately afterward.
        </p>
        <p>
          As an additional defence, we firewall the deploy engine away from Postgres, Redis,
          the API process, and the metering engine. Even a complete compromise of the deploy
          engine does not give the attacker a path to the master encryption key or the audit
          log.
        </p>
      </DocSection>

      <DocSection id="auth" title="Authentication">
        <p>
          Optivian accounts authenticate via GitHub OAuth, Google OAuth, or magic-link email
          (delivered through AWS SES). TOTP-based two-factor authentication is supported and
          can be required at the organisation level. Session cookies are HttpOnly, Secure, and
          SameSite=Lax; sessions can be revoked from the security settings page.
        </p>
        <p>
          API tokens are SHA-256 hashed at rest. The full token is shown to the user exactly
          once, at creation time, and never again. Tokens can be scoped, rotated, and revoked.
          Every API call resolves to an actor in the audit log.
        </p>
      </DocSection>

      <DocSection id="audit" title="Audit logging">
        <p>
          Every mutating API call writes one row to an append-only audit table. The row records
          the actor, the organisation, the action, the resource, a SHA-256 hash of the payload,
          the result, and the timestamp. Read paths are not logged; the goal is forensic
          accountability for change, not traffic analysis.
        </p>
        <p>
          The audit log is exported to your organisation&apos;s storage on Pro and Business
          plans. It is the source of truth for the &ldquo;who changed what when&rdquo;
          questions that compliance audits care about.
        </p>
      </DocSection>

      <DocSection id="vuln" title="Vulnerability management">
        <p>
          Every container image we ship is scanned with Trivy on each build. Builds with
          critical CVEs are blocked. Application dependencies are scanned with{" "}
          <code className="px-1.5 py-0.5 rounded-[6px] bg-[var(--color-panel-3)] text-[var(--color-text)] font-mono text-[12.5px]">pnpm audit</code>{" "}
          on every CI run; high or critical findings block merge until resolved or
          time-boxed-waivered.
        </p>
        <p>
          Secrets in source are caught by gitleaks, run as a pre-commit hook locally and as a
          required CI check. Renovate produces grouped weekly dependency PRs; humans never bump
          versions ad-hoc.
        </p>
      </DocSection>

      <DocSection id="ops" title="Operational security">
        <p>
          Our internal infrastructure (build hosts, deploy engine, database hosts) sits behind
          Tailscale; the only path to administrative access is via authenticated, key-rotated
          ACL nodes. Bastion hosts are not exposed to the public internet. SSH keys are
          short-lived and rotated automatically.
        </p>
        <p>
          The base operating system on every host is hardened by Ansible playbooks (kernel
          parameters, sshd configuration, firewall rules) that are reviewed in code and applied
          by CI. We run external uptime probes and self-hosted logging and error reporting.
        </p>
      </DocSection>

      <DocSection id="incidents" title="Incident response">
        <p>
          Customer-impacting incidents are tracked publicly on{" "}
          <a
            href={SITE.status}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            {SITE.status.replace(/^https?:\/\//, "")}
          </a>{" "}
          with start time, scope, and live updates. Post-mortems are published within ten
          business days for any P1 incident, including the timeline, root cause, and what we
          changed to prevent recurrence.
        </p>
        <p>
          For data-handling incidents that affect customer personal data, notification follows
          GDPR Article 33 timelines (72 hours of becoming aware) and DPDPA equivalents for
          Indian customers. Notifications go to the organisation&apos;s billing-contact email.
        </p>
      </DocSection>
    </DocumentShell>
  );
}
