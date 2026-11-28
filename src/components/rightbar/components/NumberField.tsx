import * as React from "react";
import UnitInput from "./UnitInput";
import { cx } from "./cx";

export interface NumberFieldProps {
  id: string;
  label: string;
  value: number;
  onChange: (v: number) => void;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
  minMessage?: string;
  disabled?: boolean;
  compact?: boolean;
}

function formatValue(value: number): string {
  return Number.isInteger(value) ? String(value) : String(+value.toFixed(4));
}

export default function NumberField({
  id, label, value, onChange, unit, min, max, step, hint, minMessage, disabled,
}: NumberFieldProps) {
  const [text, setText] = React.useState(() => formatValue(value));
  React.useEffect(() => setText(formatValue(value)), [value]);

  const trimmed = text.trim();
  const parsed = trimmed === "" ? NaN : Number(trimmed);
  let error: string | null = null;
  if (trimmed === "") error = `${label} est obligatoire`;
  else if (Number.isNaN(parsed)) error = `${label} doit être un nombre`;
  else if (min !== undefined && parsed < min) error = minMessage ?? `Minimum : ${min}`;
  else if (max !== undefined && parsed > max) error = `Maximum : ${max}`;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    setText(raw);
    const next = raw.trim() === "" ? NaN : Number(raw);
    if (!Number.isNaN(next) && (min === undefined || next >= min) && (max === undefined || next <= max)) {
      onChange(next);
    }
  };

  const errorId = `${id}-error`;

  return (
    <div className={cx("flex flex-col gap-1.5", disabled && "opacity-50")}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-slate-300">{label}</label>
        {hint ? <span className="text-[10px] text-slate-500">{hint}</span> : null}
      </div>
      <UnitInput
        id={id}
        type="number"
        value={text}
        onChange={handleChange}
        unit={unit}
        min={min}
        max={max}
        step={step ?? "any"}
        disabled={disabled}
        invalid={error !== null}
        aria-invalid={error !== null || undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error ? <p id={errorId} role="alert" className="text-[11px] leading-tight text-red-400">{error}</p> : null}
    </div>
  );
}
