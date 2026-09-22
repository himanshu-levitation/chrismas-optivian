import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="bg-[var(--color-accent-soft)] text-[var(--color-accent-deep)] text-[13px] font-semibold flex items-center justify-center gap-2.5 py-[9px] px-6 tracking-[0.02em] text-center">
      <span>Now available: managed Redis 7 and cron jobs with run history</span>
      <Link
        href="/products/"
        className="text-[var(--color-accent)] font-bold underline underline-offset-[3px] whitespace-nowrap hover:text-[var(--color-accent-deep)]"
      >
        See what&apos;s new →
      </Link>
    </div>
  );
}
