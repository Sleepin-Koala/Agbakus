import type { ReactNode } from "react";
import { useResizableWidth } from "../hooks/useResizableWidth";

type ResizablePanelProps = {
  children: ReactNode;
  initialWidth?: number;
  minWidth?: number;
  maxWidth?: number;
  handleLabel?: string;
};

export function ResizablePanel({
  children,
  initialWidth = 204,
  minWidth = 160,
  maxWidth = 360,
  handleLabel = "Redimensionner le panneau",
}: ResizablePanelProps) {
  const { width, isResizing, handleProps } = useResizableWidth({
    initialWidth,
    minWidth,
    maxWidth,
    step: 10,
  });

  return (
    <div
      className={`
        relative h-full shrink-0
        ${isResizing ? "select-none" : ""}
      `}
      style={{
        width: `${width}px`,
        flex: "0 0 auto",
      }}
    >
      {children}

      {/* Poignée de redimensionnement */}
      <div
        {...handleProps}
        role="separator"
        aria-orientation="vertical"
        aria-label={handleLabel}
        aria-valuemin={minWidth}
        aria-valuemax={maxWidth}
        aria-valuenow={Math.round(width)}
        aria-valuetext={`${Math.round(width)} pixels`}
        tabIndex={0}
        title="Déplacer pour redimensionner · Double-clic pour réinitialiser"
        className="
          group absolute right-0 top-0 z-30
          flex h-full w-2 translate-x-1/2
          cursor-col-resize touch-none
          items-center justify-center
          outline-none
          focus-visible:ring-2
          focus-visible:ring-inset
          focus-visible:ring-blue-400
        "
      >
        <span
          className={`
            h-full w-[2px] transition-colors duration-150
            ${
              isResizing
                ? "bg-blue-400"
                : "bg-transparent group-hover:bg-blue-400"
            }
          `}
        />
      </div>
    </div>
  );
}