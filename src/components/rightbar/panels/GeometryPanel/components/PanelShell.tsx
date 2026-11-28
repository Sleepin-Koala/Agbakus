import type { ReactNode } from "react";
import type { IconType } from "react-icons";

export function PanelShell({ title, icon: HeaderIcon, footer, children }: {
  title: string; icon: IconType; footer?: ReactNode; children: ReactNode;
}) {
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
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-4 [scrollbar-color:#334155_transparent] [scrollbar-width:thin]">
        {children}
      </div>
      {footer ? <footer className="shrink-0 border-t border-white/[0.07] bg-[#0d1425] p-4">{footer}</footer> : null}
    </div>
  );
}
