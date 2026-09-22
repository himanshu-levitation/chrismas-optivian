import { Icon, type IconName } from "@/components/home/icons";

const CARDS: { icon: IconName; name: string; desc: string }[] = [
  {
    icon: "receipt",
    name: "GST-compliant invoices",
    desc: "CGST, SGST, IGST split correctly. Sequential invoice numbering, HSN 998313 on every line. Ready for your accountant on day one.",
  },
  {
    icon: "phone",
    name: "UPI Autopay & e-mandate",
    desc: "Recurring billing through UPI Autopay or card e-mandate. No manual payments, no foreign-currency surcharge.",
  },
  {
    icon: "swap",
    name: "Pay in INR or USD",
    desc: "Indian customers see INR pricing with GST. International customers see USD. Same product, billed in your currency.",
  },
];

export function IndiaFirst() {
  return (
    <section id="billing" className="max-w-[1200px] mx-auto px-8 max-[680px]:px-[18px] pt-14 pb-[88px]">
      <div className="text-center mb-11">
        <div className="text-[12px] font-bold tracking-[0.14em] uppercase text-[var(--color-accent)] mb-3.5">
          India-first billing
        </div>
        <h2 className="font-extrabold text-[40px] max-[680px]:text-[30px] tracking-[-0.02em] m-0 [text-wrap:balance]">
          Built for Indian companies,
          <br />
          by Indian companies.
        </h2>
        <p className="text-[16.5px] text-[var(--color-text-2)] max-w-[600px] mx-auto mt-[18px] leading-[1.65]">
          Most cloud platforms treat India as an afterthought. Optivian was built here, for here —
          every billing detail tuned for the way Indian businesses actually pay.
        </p>
      </div>
      <div className="grid grid-cols-3 max-[900px]:grid-cols-1 gap-4">
        {CARDS.map((b) => (
          <div
            key={b.name}
            className="bg-[var(--color-panel)] border border-[var(--color-line)] rounded-2xl py-[30px] px-7 flex flex-col gap-3"
          >
            <span className="w-[42px] h-[42px] rounded-[11px] bg-[var(--color-accent-soft)] grid place-items-center text-[var(--color-accent)]">
              <Icon name={b.icon} />
            </span>
            <div className="font-[family-name:var(--font-display)] font-bold text-[17.5px]">
              {b.name}
            </div>
            <div className="text-[14.5px] leading-[1.6] text-[var(--color-text-2)]">{b.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
