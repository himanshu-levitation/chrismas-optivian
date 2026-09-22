import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CookiePreferencesPanel } from "@/components/legal/cookie-preferences-panel";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cookie Preferences",
  description:
    "Choose which cookie categories Optivian may use during your visit. You can change this any time.",
  path: "/legal/cookie-preferences/",
});

export default function CookiePreferencesPage() {
  return (
    <>
      <JsonLd
        id="cookie-prefs-jsonld"
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Legal", path: "/legal/terms/" },
          { name: "Cookie Preferences", path: "/legal/cookie-preferences/" },
        ])}
      />

      <Section>
        <Container>
          <div className="max-w-[760px] mx-auto">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="text-[clamp(36px,5vw,56px)] leading-[1.05] font-extrabold tracking-[-0.03em] mt-4 mb-5">
              Cookie Preferences
            </h1>
            <p className="text-[var(--color-text-2)] text-[15px] leading-[1.6] mb-9">
              Control which cookie categories we may use during your visit. Essential cookies
              are required for the site to work and cannot be switched off. For details on what
              each cookie does, see the{" "}
              <Link
                href="/legal/cookie-policy/"
                className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
              >
                Cookie Policy
              </Link>
              .
            </p>

            <CookiePreferencesPanel />
          </div>
        </Container>
      </Section>
    </>
  );
}
