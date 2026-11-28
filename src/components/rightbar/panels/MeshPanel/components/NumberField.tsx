import { useEffect, useState } from "react";
const parse = (value: string) => value.trim() === "" ? NaN : Number(value.replace(",", "."));
const format = (value: number) => String(+value.toFixed(4));

export function NumberField({ label, unit, value, onChange, min, max, step, id }: {
  label: string; unit?: string; value: number; onChange: (value: number) => void; min?: number; max?: number; step?: number; id: string;
}) {
  const [text, setText] = useState(() => format(value));
  useEffect(() => {
    const parsed = parse(text);
    if (!Number.isFinite(parsed) || Math.abs(parsed - value) > 1e-9) setText(format(value));
  }, [value]);

  const parsed = parse(text);
  let error: string | null = null;
  if (!Number.isFinite(parsed)) error = "Saisir une valeur numérique.";
  else if (min !== undefined && parsed < min) error = `Minimum : ${format(min)}`;
  else if (max !== undefined && parsed > max) error = `Maximum : ${format(max)}`;

  const update = (raw: string) => {
    setText(raw);
    const next = parse(raw);
    if (Number.isFinite(next) && (min === undefined || next >= min) && (max === undefined || next <= max)) onChange(next);
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-slate-300">{label}</label>
        {unit ? <span className="text-[10px] text-slate-500">{unit}</span> : null}
      </div>
      <input
        id={id} type="number" inputMode="decimal" step={step ?? "any"}
        min={min} max={max} aria-invalid={error !== null} value={text}
        onChange={(event) => update(event.target.value)}
        className={`w-full rounded-lg border bg-[#0c1324] px-3 py-2 text-[13px] font-mono tabular-nums text-slate-100 outline-none transition-colors focus:ring-2 ${error ? "border-red-500/70 focus:border-red-400 focus:ring-red-500/10" : "border-white/[0.10] hover:border-white/[0.18] focus:border-blue-500 focus:ring-blue-500/15"}`}
      />
      {error ? <p role="alert" className="text-[10px] text-red-400">{error}</p> : null}
    </div>
  );
}
