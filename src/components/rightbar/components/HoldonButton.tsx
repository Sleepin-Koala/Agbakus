import type { ReactNode } from "react";

type HoldOnButtonProps = {
  onClick?: () => Promise<void> | void;
  onActive: boolean;
  children: ReactNode;
};

export function HoldOnButton({ onClick, children, onActive }: HoldOnButtonProps) {
  const handleClick = () => {
    if (onActive || !onClick) return;
    void onClick();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={onActive}
      className={`flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${onActive ? "cursor-wait border border-blue-400/30 bg-blue-500/15 text-blue-200" : "bg-blue-600 text-white shadow-lg shadow-blue-950/25 hover:bg-blue-500 active:bg-blue-700"}`}
    >
      {onActive ? "Sélection en cours…" : children}
    </button>
  );
}
