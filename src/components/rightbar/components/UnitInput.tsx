import * as React from "react";
import { cx } from "./cx";

interface UnitInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "className"> {
  unit?: string;
  invalid?: boolean;
  className?: string;
}

/** Numeric input with a clear, integrated unit suffix. */
export default function UnitInput({ unit, invalid, className, ...rest }: UnitInputProps) {
  return (
    <div
      className={cx(
        "flex min-w-0 items-stretch overflow-hidden rounded-lg border bg-[#0c1324] transition-colors",
        invalid
          ? "border-red-500/70 focus-within:border-red-400"
          : "border-white/[0.10] hover:border-white/[0.18] focus-within:border-blue-500",
        className,
      )}
    >
      <input
        {...rest}
        inputMode="decimal"
        className="w-full min-w-0 bg-transparent px-3 py-2 text-[13px] font-mono tabular-nums text-slate-100 outline-none placeholder:text-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
      />
      {unit ? (
        <span className="flex shrink-0 select-none items-center border-l border-white/[0.08] bg-white/[0.025] px-2.5 text-[11px] font-medium text-slate-500">
          {unit}
        </span>
      ) : null}
    </div>
  );
}
