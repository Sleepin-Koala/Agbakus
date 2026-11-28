import type { ReactNode } from "react";
export function Field({ label, badge, hint, children }: { label: string; badge?: string; hint?: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-300">{label}</span>
        {badge ? <span className="text-[10px] text-blue-300">{badge}</span> : null}
      </div>
      {children}
      {hint ? <p className="text-[10px] leading-relaxed text-slate-500">{hint}</p> : null}
    </div>
  );
}
