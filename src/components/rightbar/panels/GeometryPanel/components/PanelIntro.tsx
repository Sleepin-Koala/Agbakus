import type { ReactNode } from "react";

export function PanelIntro({ children }: { children: ReactNode }) {
  return <p className="text-[11px] leading-relaxed text-slate-400">{children}</p>;
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <span className="block text-xs font-medium text-slate-300">{label}</span>
      {children}
    </div>
  );
}
