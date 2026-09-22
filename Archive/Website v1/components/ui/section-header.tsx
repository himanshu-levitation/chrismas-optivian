import { Eyebrow } from "./eyebrow";

export function SectionHeader({
  eyebrow,
  title,
  description,
  rightSlot,
  accentTitle,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  rightSlot?: React.ReactNode;
  accentTitle?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
      <div className="max-w-[640px]">
        {eyebrow ? <Eyebrow className="block mb-3.5">{eyebrow}</Eyebrow> : null}
        <h2 className="text-[clamp(28px,3.4vw,40px)] leading-[1.05] tracking-[-0.03em] font-bold">
          {title}
          {accentTitle ? (
            <>
              {" "}
              <span className="text-[var(--color-accent)]">{accentTitle}</span>
            </>
          ) : null}
        </h2>
        {description ? (
          <p className="mt-4 text-[15px] leading-[1.55] text-[var(--color-text-2)] max-w-[560px]">
            {description}
          </p>
        ) : null}
      </div>
      {rightSlot ? <div>{rightSlot}</div> : null}
    </div>
  );
}
