import type { ReactNode } from "react";
import type { IconType } from "react-icons";

export function PanelShell({ title, icon: HeaderIcon, selected, footer, children }: {
  title: string;
  icon: IconType;
  selected?: { icon: IconType; label: string; status?: string };
  footer?: ReactNode;
  children: ReactNode;
}) {
  const SelectedIcon = selected?.icon;
  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-[#11182b] text-slate-100">
      <header className="flex shrink-0 items-center gap-3 border-b border-white/[0.07] px-4 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
          <HeaderIcon aria-hidden className="text-lg" />
        </span>
        <div className="min-w-0">
          <h2 className="truncate text-[13px] font-semibold text-slate-100">{title}</h2>
          <p className="mt-0.5 text-[10px] text-slate-500">Configuration du modèle</p>
        </div>
      </header>
      {selected && SelectedIcon ? (
        <div className="shrink-0 border-b border-white/[0.07] bg-[#0d1425] px-4 py-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">Élément sélectionné</p>
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <SelectedIcon aria-hidden className="shrink-0 text-lg text-blue-300" />
              <span className="truncate text-xs font-medium text-slate-200">{selected.label}</span>
            </div>
            {selected.status ? <span className="shrink-0 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">{selected.status}</span> : null}
          </div>
        </div>
      ) : null}
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-4 [scrollbar-color:#334155_transparent] [scrollbar-width:thin]">{children}</div>
      {footer ? <footer className="shrink-0 border-t border-white/[0.07] bg-[#0d1425] p-4">{footer}</footer> : null}
    </div>
  );
}
