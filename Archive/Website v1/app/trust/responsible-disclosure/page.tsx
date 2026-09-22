import { DocumentShell, DocSection } from "@/components/layouts/document-shell";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Responsible disclosure",
  description:
    "How to safely report a security issue in Optivian. Scope, safe-harbour, PGP key, and rewards.",
  path: "/trust/responsible-disclosure/",
});

export default function DisclosurePage() {
  return (
    <DocumentShell
      eyebrow="Trust"
      title="Responsible disclosure"
      lead="If you believe you&rsquo;ve found a security issue in Optivian, we&rsquo;d love to hear from you. Here&rsquo;s how to report it safely."
      lastUpdated="2026-05-09"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Trust", path: "/trust/" },
        { name: "Responsible disclosure", path: "/trust/responsible-disclosure/" },
      ]}
      toc={[
        { id: "report", label: "How to report" },
        { id: "scope", label: "Scope" },
        { id: "out-of-scope", label: "Out of scope" },
        { id: "safe-harbour", label: "Safe harbour" },
        { id: "rewards", label: "Rewards" },
        { id: "credit", label: "Acknowledgement" },
      ]}
    >
      <DocSection id="report" title="How to report">
        <p>
          Send the report to{" "}
          <a
            href={`mailto:${SITE.securityEmail}`}
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            {SITE.securityEmail}
          </a>
          . Please include reproduction steps, expected vs. actual behaviour, and the impact you
          can show. If you can include a minimal proof-of-concept (HTTP request, payload, or
          short script), it dramatically speeds up triage.
        </p>
        <p>
          For sensitive reports, encrypt your message with our PGP key. The key fingerprint and
          contact channels are also published in our{" "}
          <a
            href="/.well-known/security.txt"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            /.well-known/security.txt
          </a>{" "}
          file (RFC 9116). The PGP key itself will be linked here when our public-key
          infrastructure goes live; in the interim, mention &ldquo;PGP key request&rdquo; in
          your initial email and we&apos;ll send it inline.
        </p>
        <p>
          We acknowledge every report within two business days and provide a status update at
          least every seven days until the issue is resolved.
        </p>
      </DocSection>

      <DocSection id="scope" title="Scope">
        <p>The following Optivian-owned assets are in scope:</p>
        <ul className="list-disc pl-6 flex flex-col gap-1.5">
          <li>
            <code className="px-1.5 py-0.5 rounded-[6px] bg-[var(--color-panel-3)] text-[var(--color-text)] font-mono text-[12.5px]">{SITE.domain}</code>{" "}
            (this marketing site) and its subdomains
          </li>
          <li>
            <code className="px-1.5 py-0.5 rounded-[6px] bg-[var(--color-panel-3)] text-[var(--color-text)] font-mono text-[12.5px]">{SITE.appHost}</code>{" "}
            (the customer dashboard)
          </li>
          <li>The public REST API at <code className="px-1.5 py-0.5 rounded-[6px] bg-[var(--color-panel-3)] text-[var(--color-text)] font-mono text-[12.5px]">{SITE.apiHost}</code></li>
          <li>
            The Optivian CLI (
            <code className="px-1.5 py-0.5 rounded-[6px] bg-[var(--color-panel-3)] text-[var(--color-text)] font-mono text-[12.5px]">optivian</code>) and
            its update channel
          </li>
        </ul>
      </DocSection>

      <DocSection id="out-of-scope" title="Out of scope">
        <p>
          The following are out of scope. Please do not test or report against these — we&apos;ll
          decline the report:
        </p>
        <ul className="list-disc pl-6 flex flex-col gap-1.5">
          <li>Customer applications hosted on Optivian (test only your own)</li>
          <li>Denial-of-service or volumetric attacks against any production endpoint</li>
          <li>Social engineering or phishing of Optivian staff or contractors</li>
          <li>Physical attacks against our infrastructure or offices</li>
          <li>Issues in third-party software not under Optivian&apos;s control</li>
          <li>
            Reports without a clear security impact (e.g. missing CSP directives on the
            marketing site, version disclosure, plain best-practice findings)
          </li>
        </ul>
      </DocSection>

      <DocSection id="safe-harbour" title="Safe harbour">
        <p>
          We will not pursue civil or criminal action against researchers who:
        </p>
        <ul className="list-disc pl-6 flex flex-col gap-1.5">
          <li>Make a good-faith effort to comply with this policy</li>
          <li>Avoid privacy violations, destruction of data, and interruption of service</li>
          <li>Limit testing to accounts they own or have explicit permission to test</li>
          <li>Give us a reasonable time to fix the issue before disclosing publicly</li>
        </ul>
        <p>
          If a third party initiates legal action against you for activity you conducted in
          compliance with this policy, we will make it known that your activity was
          authorised.
        </p>
      </DocSection>

      <DocSection id="rewards" title="Rewards">
        <p>
          We&apos;re currently pre-launch and do not yet run a formal bug-bounty programme.
          However, we pay rewards for valid, in-scope reports at our discretion based on
          severity, novelty, and quality of the report. Indicative bands:
        </p>
        <ul className="list-disc pl-6 flex flex-col gap-1.5">
          <li>Critical (RCE, full account takeover, master-key disclosure): ₹25,000 – ₹2,00,000</li>
          <li>High (privilege escalation, persistent XSS in dashboard): ₹10,000 – ₹50,000</li>
          <li>Medium (SSRF, IDOR, sensitive data leak): ₹5,000 – ₹20,000</li>
          <li>Low (CSRF on non-sensitive actions, info disclosure): swag and acknowledgement</li>
        </ul>
        <p>
          We&apos;ll formalise this into a public bug-bounty programme once we&apos;re past
          general availability. Until then, we set rewards in good faith.
        </p>
      </DocSection>

      <DocSection id="credit" title="Acknowledgement">
        <p>
          With your permission, we&apos;ll list valid reporters on our public Hall of Fame
          (coming soon, once we have one). If you prefer to remain anonymous, just say so.
        </p>
        <p>
          Thank you for helping keep Optivian and our customers safe.
        </p>
      </DocSection>
    </DocumentShell>
  );
}
