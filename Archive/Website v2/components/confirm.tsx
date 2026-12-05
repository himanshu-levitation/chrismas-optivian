/**
 * Visible gap marker. The content rules forbid inventing facts: anything not on
 * the founder's Fact Sheet renders as a dashed placeholder until it is filled.
 */
export function Confirm({ children }: { children: string }) {
  return <span className="gap">[CONFIRM: {children}]</span>;
}

export function NeedsFact({ children }: { children: string }) {
  return <span className="gap">[NEEDS FACT: {children}]</span>;
}
