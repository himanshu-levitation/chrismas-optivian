import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

const cases = [
  {
    href: "/solutions/nextjs/",
    title: "SaaS founders shipping their first product",
    items: [
      { title: "Web service + Postgres", body: "Two clicks to a running app with a managed database." },
      { title: "Custom domain + TLS", body: "Point your DNS, we provision the cert. Auto-renewed forever." },
      { title: "Encrypted env vars", body: "Per-organisation HKDF subkey. Never logged, never leaked." },
    ],
    cta: "Deploy a Next.js app",
    available: true,
  },
  {
    href: "/solutions/fastapi/",
    title: "Teams running APIs and microservices",
    items: [
      { title: "Health checks + autoscaling", body: "We watch your healthcheck path and scale within plan limits." },
      { title: "Background workers + cron", body: "Same deploy pipeline for every service in the org." },
      { title: "Audit log on every change", body: "Append-only log of every mutation. Compliance-ready." },
    ],
    cta: "Deploy a FastAPI service",
    available: true,
  },
  {
    href: "/solutions/migrate-from-heroku/",
    title: "Engineers leaving Heroku, Vercel, or AWS",
    items: [
      { title: "Same Procfile-style mental model", body: "Web, worker, release — but on bare-metal pricing." },
      { title: "Push-to-deploy from GitHub", body: "Existing CI/CD continues to work. We handle build + run." },
      { title: "Migration support", body: "We help you cut over without dropping a request." },
    ],
    cta: "Migrate from Heroku",
    available: true,
  },
];

export function UseCases() {
  return (
    <Section>
      <Container>
        <SectionHeader
          eyebrow="Who builds on Optivian"
          title="Built for the team that ships."
          accentTitle="Whatever stage you&rsquo;re at."
        />
        <div className="grid grid-cols-3 gap-[18px] max-[1100px]:grid-cols-1">
          {cases.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="relative overflow-hidden rounded-[16px] p-[26px_24px_24px] min-h-[340px] block hover:-translate-y-[2px] transition-transform duration-300"
              style={{
                background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.95))",
                border: "1px solid rgba(255,255,255,.06)",
              }}
            >
              <h3 className="text-[22px] font-bold tracking-[-0.02em] leading-[1.15] mt-3.5 mb-[18px] max-w-[80%]">
                {c.title}
              </h3>
              <ul className="flex flex-col gap-3.5 mb-[18px] relative z-[1]">
                {c.items.map((it) => (
                  <li key={it.title} className="flex gap-3 items-start">
                    <span
                      className="w-[30px] h-[30px] flex-none rounded-[8px] grid place-items-center text-[var(--color-lime)]"
                      style={{
                        background:
                          "linear-gradient(160deg, rgba(168,199,60,.14), rgba(168,199,60,.03))",
                        border: "1px solid rgba(168,199,60,.2)",
                      }}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                        <path
                          d="M3 8.5L6 11.5l7-7"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div>
                      <h4 className="text-[13px] font-semibold text-[var(--color-text)] mb-0.5">
                        {it.title}
                      </h4>
                      <p className="text-[11.5px] text-[var(--color-text-3)] leading-[1.5]">
                        {it.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <span className="inline-flex gap-1.5 text-[var(--color-lime)] text-[13px] font-medium relative z-[1]">
                {c.cta} →
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
