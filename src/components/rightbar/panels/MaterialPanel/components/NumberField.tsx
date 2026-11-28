import { useEffect, useState } from "react";

export function NumberField({ label, unit, value, step, id, disabled }: {
  label: string; unit?: string; value: number; step?: number; id: string; disabled?: boolean;
}) {
  const [text, setText] = useState(() => String(value ?? ""));
  useEffect(() => { setText(String(value ?? "")); }, [value]);

  return (
    <div className={`space-y-1.5 ${disabled ? "opacity-45" : ""}`}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-slate-300">
          {label}{disabled ? " · indisponible" : ""}
        </label>
        {unit ? <span className="text-[10px] text-slate-500">{unit}</span> : null}
      </div>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        disabled={disabled}
        step={step ?? "any"}
        value={text}
        readOnly
        className="w-full rounded-lg border border-white/[0.08] bg-[#0c1324] px-3 py-2 text-[13px] font-mono tabular-nums text-slate-200 outline-none disabled:cursor-not-allowed"
      />
    </div>
  );
}
