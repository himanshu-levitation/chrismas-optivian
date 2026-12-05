import type { Metadata } from "next";
import { DocHero, DocLayout, DocSection } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/acceptable-use/" },
  title: "Acceptable Use Policy",
  description: "What you can and cannot host on Optivian. Designed to keep the platform safe for everyone.",
};

export default function Page() {
  return (
    <>
      <DocHero eyebrow="Legal" meta={[["Updated", "2026-05-09"], ["Report abuse", <a key="Report abuse" href={`mailto:${SITE.abuseEmail}`}>{SITE.abuseEmail}</a>]]} title={<>Acceptable Use Policy</>} lede="A short, plain-language list of what you can and cannot use Optivian for. Most customers will never have to think about it; the few who would are the reason it exists." />
      <DocLayout updated="2026-05-09" toc={[
        { id: "scope", label: "Scope" },
        { id: "prohibited", label: "Prohibited content & activity" },
        { id: "abuse", label: "Abuse of platform resources" },
        { id: "law", label: "Compliance with law" },
        { id: "enforcement", label: "Enforcement" },
        { id: "report", label: "Reporting violations" },
      ]}>
      <DocSection id="scope" title="Scope">
        <p>
          This policy applies to everything you host, deploy, run, or transmit using Optivian
          — your applications, the data they handle, and the email or other traffic they
          generate. Violations may result in suspension or termination as described in our{" "}
          <a
            href="/terms/"
           
          >
            Terms of Service
          </a>
          .
        </p>
      </DocSection>

      <DocSection id="prohibited" title="Prohibited content & activity">
        <p>You may not use Optivian to host, distribute, or facilitate:</p>
        <ul>
          <li>Child sexual abuse material (CSAM) — reported to NCMEC and Indian authorities immediately</li>
          <li>Malware, ransomware, command-and-control infrastructure, or exploit kits</li>
          <li>Phishing, credential-stealing landing pages, or spoofed brand sites</li>
          <li>Content that incites or facilitates violence against people on the basis of race, religion, gender, sexual orientation, disability, or national origin</li>
          <li>Material that infringes someone else&apos;s copyright, trademark, or trade secret</li>
          <li>Doxxing, non-consensual intimate imagery, or harassment campaigns</li>
          <li>Unsolicited bulk email (spam) or SMS, including grey-market mailing lists</li>
          <li>Crypto mining or proof-of-work workloads (these starve the platform of capacity others paid for)</li>
          <li>High-frequency trading bots that scrape or hammer rate-limited public APIs of third parties</li>
        </ul>
      </DocSection>

      <DocSection id="abuse" title="Abuse of platform resources">
        <p>
          Even legitimate workloads can become abuse if they harm other tenants. You must not:
        </p>
        <ul>
          <li>Probe, scan, or attempt to penetrate Optivian infrastructure beyond your own resources</li>
          <li>Bypass plan limits, including by sharing accounts, automating signup, or splitting workloads across many free accounts</li>
          <li>Interfere with another customer&apos;s ability to use the Service</li>
          <li>Use Optivian to launch DoS attacks against any third party</li>
          <li>Run open-relay SMTP, open DNS resolvers, or open proxies</li>
        </ul>
      </DocSection>

      <DocSection id="law" title="Compliance with law">
        <p>
          You are responsible for ensuring your use of Optivian complies with the laws that
          apply to you and your end users. This includes data-protection law (GDPR, DPDPA),
          consumer-protection law, sanctions regimes, export controls, and any sector-specific
          rules (financial services, healthcare, gambling, etc.).
        </p>
      </DocSection>

      <DocSection id="enforcement" title="Enforcement">
        <p>
          Where we detect a violation, our response is proportionate to the severity:
        </p>
        <ul>
          <li>For unintentional or low-impact violations, we&apos;ll typically warn and ask you to remediate within a reasonable time.</li>
          <li>For abuse of platform resources or actively-running malicious code, we may suspend the affected service immediately, with notice to follow.</li>
          <li>For CSAM, terrorism content, or active malware C2, we will suspend immediately, preserve evidence, and report to law enforcement.</li>
        </ul>
        <p>
          We reserve the right to determine in good faith whether content or activity violates
          this policy, and to act accordingly.
        </p>
      </DocSection>

      <DocSection id="report" title="Reporting violations">
        <p>
          To report a suspected AUP violation by a project hosted on Optivian, email{" "}
          <a
            href={`mailto:${SITE.abuseEmail}`}
           
          >
            {SITE.abuseEmail}
          </a>
          . Include a URL or other identifier, the nature of the violation, and any evidence.
          For copyright takedowns, please email{" "}
          <a
            href={`mailto:${SITE.legalEmail}`}
           
          >
            {SITE.legalEmail}
          </a>{" "}
          with the standard DMCA-style notice elements.
        </p>
      </DocSection>
          </DocLayout>
    </>
  );
}
