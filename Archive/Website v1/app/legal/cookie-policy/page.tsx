import { DocumentShell, DocSection } from "@/components/layouts/document-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "What cookies and similar technologies Optivian uses, why, and how you can control them.",
  path: "/legal/cookie-policy/",
});

export default function CookiePolicyPage() {
  return (
    <DocumentShell
      eyebrow="Legal"
      title="Cookie Policy"
      lead="The cookies and similar technologies Optivian uses, what they do, and how you can change your mind at any time."
      lastUpdated="2026-05-09"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Legal", path: "/legal/terms/" },
        { name: "Cookie Policy", path: "/legal/cookie-policy/" },
      ]}
      toc={[
        { id: "what", label: "What cookies are" },
        { id: "categories", label: "Categories we use" },
        { id: "specifics", label: "Cookies in detail" },
        { id: "control", label: "How to control cookies" },
        { id: "changes", label: "Changes" },
      ]}
    >
      <DocSection id="what" title="What cookies are">
        <p>
          Cookies are small text files that websites store in your browser to remember things
          about your visit. Similar technologies include localStorage, sessionStorage, and
          pixel tags. This Policy uses &ldquo;cookies&rdquo; as a shorthand for all of them.
        </p>
      </DocSection>

      <DocSection id="categories" title="Categories we use">
        <p>We group cookies into two categories:</p>
        <ul className="list-disc pl-6 flex flex-col gap-1.5">
          <li>
            <strong>Essential.</strong> Required for the site to work — for example, to remember
            that you&apos;re logged in or to keep your cookie-consent choice. These cannot be
            switched off in the cookie banner.
          </li>
          <li>
            <strong>Analytics.</strong> Help us understand how the site is used so we can
            improve it. Loaded only after you consent.
          </li>
        </ul>
        <p>
          We do <strong>not</strong> use advertising cookies, tracking pixels for ad networks,
          or third-party social-media cookies on our marketing site.
        </p>
      </DocSection>

      <DocSection id="specifics" title="Cookies in detail">
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="text-[var(--color-text-2)] text-[11.5px] uppercase tracking-[0.14em]">
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Name</th>
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Category</th>
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Purpose</th>
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Lifetime</th>
              </tr>
            </thead>
            <tbody className="text-[var(--color-text-2)] align-top">
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3 font-mono text-[12px]">optivian:cookie-consent:v1</td>
                <td className="py-3 pr-3">Essential</td>
                <td className="py-3 pr-3 text-[var(--color-text-2)]">
                  Stores your cookie-banner choice (accept all / essential only) in
                  localStorage.
                </td>
                <td className="py-3 text-[var(--color-text-2)]">Until you clear it</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3 font-mono text-[12px]">_session</td>
                <td className="py-3 pr-3">Essential</td>
                <td className="py-3 pr-3 text-[var(--color-text-2)]">
                  Authenticated session (only set inside the customer dashboard, not on this
                  marketing site).
                </td>
                <td className="py-3 text-[var(--color-text-2)]">Up to 30 days</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3 font-mono text-[12px]">_csrf</td>
                <td className="py-3 pr-3">Essential</td>
                <td className="py-3 pr-3 text-[var(--color-text-2)]">
                  CSRF token for forms (only on the dashboard).
                </td>
                <td className="py-3 text-[var(--color-text-2)]">Session</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[12.5px] text-[var(--color-text-2)] mt-2">
          We&apos;ll add analytics cookies when we deploy our analytics layer. Until then, the
          marketing site sets only the essential consent cookie above.
        </p>
      </DocSection>

      <DocSection id="control" title="How to control cookies">
        <p>
          Use the{" "}
          <a
            href="/legal/cookie-preferences/"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            Cookie Preferences page
          </a>{" "}
          to change your choice at any time. You can also clear cookies and storage in your
          browser&apos;s privacy settings, which will reset your consent on next visit.
        </p>
        <p>
          Blocking essential cookies will prevent parts of the dashboard from working
          correctly.
        </p>
      </DocSection>

      <DocSection id="changes" title="Changes">
        <p>
          When we add or change cookies, we&apos;ll update this Policy and (where required by
          law) refresh the consent banner so you can re-choose.
        </p>
      </DocSection>
    </DocumentShell>
  );
}
