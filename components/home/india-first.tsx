import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export function IndiaFirst() {
  const items = [
    {
      title: "GST-compliant invoices",
      body: "CGST, SGST, IGST split correctly. Sequential invoice numbering. HSN 998313 on every line. Ready for your accountant on day one.",
    },
    {
      title: "UPI Autopay & e-mandate",
      body: "Recurring billing through UPI Autopay or card e-mandate. No more manually paying every month, no foreign-currency surcharge.",
    },
    {
      title: "Pay in INR or USD",
      body: "Indian customers see INR pricing with GST. International customers see USD. Same product, billed in your currency.",
    },
  ];

  return (
    <Section>
      <Container>
        <div
          className="relative overflow-hidden rounded-[20px] p-9 grid grid-cols-[280px_1fr] gap-[30px] max-[1100px]:grid-cols-1 max-md:p-6"
          style={{
            background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.9))",
            border: "1px solid rgba(255,255,255,.06)",
          }}
        >
          <span
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(40% 40% at 100% 50%, rgba(168,199,60,.07), transparent 70%), radial-gradient(30% 30% at 80% 30%, rgba(215,255,100,.05), transparent 70%)",
            }}
            aria-hidden="true"
          />
          <div className="relative z-[1] flex flex-col justify-between gap-7">
            <div>
              <Eyebrow>India-first billing</Eyebrow>
              <h2 className="text-[30px] font-bold tracking-[-0.02em] leading-[1.1] mt-3.5 mb-3.5">
                Built for Indian companies, by Indian companies.
              </h2>
              <p className="text-[var(--color-text-3)] text-[13.5px] leading-[1.6] mb-[18px]">
                Most cloud platforms treat India as an afterthought. Optivian was built here, for
                here. Every billing detail is tuned for the way Indian businesses actually pay.
              </p>
              <a
                href="/pricing/"
                className="text-[13px] text-[var(--color-lime)] font-medium inline-flex items-center gap-1.5 hover:text-[var(--color-lime-2)]"
              >
                See pricing in INR →
              </a>
            </div>
          </div>

          <div className="relative z-[1] grid grid-cols-1 gap-4">
            {items.map((it) => (
              <div
                key={it.title}
                className="flex gap-3.5 p-4 rounded-[12px]"
                style={{
                  background: "rgba(8,10,6,.7)",
                  border: "1px solid rgba(255,255,255,.06)",
                }}
              >
                <span
                  className="w-9 h-9 flex-none rounded-[9px] grid place-items-center text-[var(--color-lime)]"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(168,199,60,.14), rgba(168,199,60,.03))",
                    border: "1px solid rgba(168,199,60,.2)",
                  }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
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
                  <h4 className="text-[14px] font-semibold text-[var(--color-text)] mb-1">
                    {it.title}
                  </h4>
                  <p className="text-[12.5px] text-[var(--color-text-3)] leading-[1.55]">
                    {it.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
