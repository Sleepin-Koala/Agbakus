import type { ReactNode } from "react";
export function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return <div className="flex items-center justify-between gap-3 py-1 text-[11px]"><span className="text-slate-500">{label}</span><span className="text-right font-mono tabular-nums text-slate-200">{children}</span></div>;
}
