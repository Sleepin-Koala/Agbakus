import type { ReactNode } from "react";
export function SectionLabel({ children }: { children: ReactNode }) {
  return <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">{children}</span>;
}
