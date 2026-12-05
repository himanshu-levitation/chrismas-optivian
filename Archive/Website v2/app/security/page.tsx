import type { Metadata } from "next";
import { DocHero, DocLayout, DocSection, FinalCta } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security",
  description: "How Optivian protects your apps, secrets and data: tenant isolation, encryption, audit logs and responsible disclosure.",
};

const TOC = [
  { id: "isolation", label: "Tenant isolation" },
  { id: "secrets", label: "Secrets and encryption" },
  { id: "network", label: "Network" },
  { id: "builds", label: "Builds and images" },
  { id: "access", label: "Access and audit" },
  { id: "webhooks", label: "Webhooks and integrations" },
  { id: "backups", label: "Backups" },
  { id: "disclosure", label: "Reporting a vulnerability" },
];

export default function SecurityPage() {
  return (
    <>
      <DocHero eyebrow="Security" meta={[["Report to", <a key="Report to" href={`mailto:${SITE.securityEmail}`}>{SITE.securityEmail}</a>], ["Response", "Acknowledged, then updated"]]} title={<>Your tenant <b>is yours.</b></>} lede="What we do today to protect your apps, secrets and data." >
        <a href={`mailto:${SITE.securityEmail}`} className="btn btn-y">Report a vulnerability</a>
      </DocHero>
      <DocLayout toc={TOC}>
        <DocSection id="isolation" title="Tenant isolation">
          <p>Each tenant runs on its own network. Services from other customers cannot reach yours. Every container runs with CPU and memory limits, and never as root without them.</p>
        </DocSection>
        <DocSection id="secrets" title="Secrets and encryption">
          <p>Environment variables are encrypted at rest with AES-256-GCM, using a key derived per organisation. They are decrypted only at deploy time, handed to that single deploy, and the plaintext is discarded immediately after.</p>
          <p>All traffic to your apps is served over TLS. Traffic between our own internal services uses mutual TLS.</p>
        </DocSection>
        <DocSection id="network" title="Network">
          <p>Databases and caches are reachable only over the private network, never from the public internet. Administrative access to our servers goes through a private operations network; there is no public SSH.</p>
          <p>Rate limits apply both at the edge and inside the application.</p>
        </DocSection>
        <DocSection id="builds" title="Builds and images">
          <p>Builds run on isolated build nodes. Images are scanned for known vulnerabilities before promotion, and releases with critical findings can be blocked by policy.</p>
        </DocSection>
        <DocSection id="access" title="Access and audit">
          <p>Every change that touches your organisation, from a deploy to an environment variable edit, writes an entry to an append-only audit log with who did it, what changed and when. You can read your organisation&apos;s audit log in the dashboard.</p>
        </DocSection>
        <DocSection id="webhooks" title="Webhooks and integrations">
          <p>Every inbound webhook is signature-verified on the raw request body, with a constant-time comparison, before anything else happens. Unsigned or invalid requests are rejected.</p>
        </DocSection>
        <DocSection id="backups" title="Backups">
          <p>Databases have backups and point-in-time restore. Platform data is snapshotted nightly to object storage.</p>
        </DocSection>
        <DocSection id="disclosure" title="Reporting a vulnerability">
          <p>If you find a security issue, email <a href={`mailto:${SITE.securityEmail}`}>{SITE.securityEmail}</a> with the details and steps to reproduce. Please give us reasonable time to fix it before disclosing it publicly. We will acknowledge your report and keep you updated.</p>
        </DocSection>
      </DocLayout>
      <FinalCta />
    </>
  );
}
