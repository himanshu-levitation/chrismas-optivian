import Link from "next/link";
import { PRODUCTS } from "@/lib/site";
import { Icon, type IconName } from "@/components/home/icons";

/** Icon per product slug — matches the approved design's icon set. */
const PRODUCT_ICONS: Record<string, IconName> = {
  "web-services": "monitor",
  "static-sites": "file",
  "background-workers": "cpu",
  "cron-jobs": "clock",
  postgresql: "db",
  redis: "zap",
  "git-deploy": "branch",
  cli: "terminal",
};

export function ProductsGrid() {
  const available = PRODUCTS.filter((p) => p.status === "available" && p.href);

  return (
    <section id="products" className="max-w-[1200px] mx-auto px-8 max-[680px]:px-[18px] pt-[88px] pb-10">
      <div className="text-center mb-11">
        <h2 className="font-extrabold text-[40px] max-[680px]:text-[30px] tracking-[-0.02em] m-0 leading-[1.15]">
          <span className="text-[var(--color-muted)] font-semibold">
            Every primitive your app needs,
          </span>
          <br />
          available today.
        </h2>
      </div>
      <div className="grid grid-cols-4 max-[1000px]:grid-cols-2 max-[560px]:grid-cols-1 gap-4">
        {available.map((p) => (
          <Link
            key={p.slug}
            href={p.href!}
            className="flex flex-col gap-2.5 bg-[var(--color-panel)] border border-[var(--color-line)] rounded-[14px] py-6 px-[22px] text-[var(--color-text)] transition-all duration-150 hover:border-[var(--color-accent)] hover:shadow-[0_8px_24px_rgba(102,68,232,0.10)]"
          >
            <span className="w-10 h-10 rounded-[10px] bg-[var(--color-accent-soft)] grid place-items-center text-[var(--color-accent)]">
              <Icon name={PRODUCT_ICONS[p.slug] ?? "monitor"} />
            </span>
            <span className="font-[family-name:var(--font-display)] font-bold text-[16px]">
              {p.name}
            </span>
            <span className="text-[13.5px] leading-[1.55] text-[var(--color-text-2)]">
              {p.oneLiner}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
