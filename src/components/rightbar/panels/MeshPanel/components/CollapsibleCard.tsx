import { useState, type ReactNode } from "react";
import { MdExpandMore } from "react-icons/md";

export function CollapsibleCard({ title, defaultOpen = true, children }: { title: string; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
      <button type="button" aria-expanded={open} onClick={() => setOpen((previous) => !previous)} className="flex w-full items-center justify-between gap-3 text-left text-xs font-semibold text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
        <span>{title}</span>
        <MdExpandMore aria-hidden className={`text-lg text-slate-500 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? <div className="mt-3 border-t border-white/[0.07] pt-2">{children}</div> : null}
    </section>
  );
}
