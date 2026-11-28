export function SelectInput<V extends string>({
  value, options, onChange, ariaLabel,
}: {
  value: V;
  options: ReadonlyArray<{ value: V; label: string }>;
  onChange: (value: V) => void;
  ariaLabel: string;
}) {
  return (
    <select
      aria-label={ariaLabel}
      value={value}
      onChange={(event) => onChange(event.target.value as V)}
      className="w-full rounded-lg border border-white/[0.10] bg-[#0c1324] px-3 py-2 text-[13px] text-slate-100 outline-none transition-colors hover:border-white/[0.18] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} className="bg-[#11182b]">{option.label}</option>
      ))}
    </select>
  );
}
