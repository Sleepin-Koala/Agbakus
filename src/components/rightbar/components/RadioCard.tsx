import * as React from "react";
import { cx } from "./cx";

interface RadioCardProps {
  id: string;
  selected: boolean;
  onSelect: () => void;
  onNavigate: (direction: 1 | -1) => void;
  title: string;
  caption?: string;
  icon: React.ReactNode;
}

export default function RadioCard({ id, selected, onSelect, onNavigate, title, caption, icon }: RadioCardProps) {
  return (
    <div
      id={id}
      role="radio"
      aria-checked={selected}
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); onNavigate(1); }
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); onNavigate(-1); }
        else if (event.key === " " || event.key === "Enter") { event.preventDefault(); onSelect(); }
      }}
      className={cx(
        "flex cursor-pointer select-none items-center gap-3 rounded-xl border p-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
        selected
          ? "border-blue-500/60 bg-blue-500/10 text-blue-100"
          : "border-white/[0.08] bg-[#0c1324] text-slate-300 hover:border-white/[0.16] hover:bg-white/[0.03]",
      )}
    >
      <span aria-hidden className={cx("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg [&>svg]:h-5 [&>svg]:w-5", selected ? "bg-blue-500/15 text-blue-300" : "bg-white/[0.05] text-slate-500")}>
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold">{title}</span>
        {caption ? <span className="mt-0.5 block truncate text-[10px] text-slate-500">{caption}</span> : null}
      </span>
    </div>
  );
}
