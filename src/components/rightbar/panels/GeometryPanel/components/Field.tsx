import type { ReactNode } from "react";

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div className="space-y-1.5"><span className="block text-xs font-medium text-slate-300">{label}</span>{children}</div>;
}
