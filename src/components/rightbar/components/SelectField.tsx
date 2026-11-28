export interface SelectOption<V extends string> {
  value: V;
  label: string;
  disabled?: boolean;
}

interface SelectFieldProps<V extends string> {
  id: string;
  label: string;
  value: V;
  onChange: (value: V) => void;
  options: ReadonlyArray<SelectOption<V>>;
  hint?: string;
  disabled?: boolean;
}

export default function SelectField<V extends string>({
  id, label, value, onChange, options, hint, disabled,
}: SelectFieldProps<V>) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-slate-300">{label}</label>
        {hint ? <span className="text-[10px] text-slate-500">{hint}</span> : null}
      </div>
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value as V)}
        className="w-full appearance-none rounded-lg border border-white/[0.10] bg-[#0c1324] px-3 py-2 text-[13px] text-slate-100 outline-none transition-colors hover:border-white/[0.18] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled} className="bg-[#11182b]">
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
