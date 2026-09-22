import Link from "next/link";
import { SITE } from "@/lib/site";

export function CtaBanner() {
  return (
    <section className="max-w-[1200px] mx-auto px-8 max-[680px]:px-[18px] pb-24">
      <div className="bg-[var(--color-carbon)] rounded-3xl py-16 px-14 max-[900px]:py-11 max-[900px]:px-7 flex items-center justify-between gap-10 max-[900px]:flex-col max-[900px]:items-start">
        <h2 className="font-extrabold text-[34px] max-[680px]:text-[28px] tracking-[-0.02em] text-[var(--color-bg)] m-0 leading-[1.2] max-w-[560px]">
          Ship your next deploy on Optivian.
        </h2>
        <div className="flex gap-3.5 shrink-0 max-[560px]:flex-col max-[560px]:w-full">
          <Link
            href={SITE.signupUrl}
            className="bg-[var(--color-bg)] text-[var(--color-text)] text-[15.5px] font-bold py-[13px] px-[26px] rounded-full text-center transition-colors duration-200 hover:bg-[var(--color-accent-lav)]"
          >
            Start deploying
          </Link>
          <Link
            href="/contact/"
            className="border border-[#44424D] text-[var(--color-bg)] text-[15.5px] font-semibold py-[13px] px-[26px] rounded-full text-center transition-colors duration-200 hover:border-[var(--color-accent-lav)] hover:text-[var(--color-accent-lav)]"
          >
            Contact sales
          </Link>
        </div>
      </div>
    </section>
  );
}
