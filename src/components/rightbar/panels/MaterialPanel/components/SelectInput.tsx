export function SelectInput<T extends string>({ value, onChange, options, ariaLabel, disabled }: {
  value: T; onChange: (value: T) => void; options: { value: T; label: string }[]; ariaLabel?: string; disabled?: boolean;
}) {
  return (
    <select
      aria-label={ariaLabel}
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value as T)}
      className="w-full rounded-lg border border-white/[0.10] bg-[#0c1324] px-3 py-2 text-[13px] text-slate-100 outline-none transition-colors hover:border-white/[0.18] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {options.length === 0 ? <option value="" disabled className="bg-[#11182b]">Chargement des matériaux…</option> : options.map((option) => <option key={option.value} value={option.value} className="bg-[#11182b]">{option.label}</option>)}
    </select>
  );
}
