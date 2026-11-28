import { MdCancel, MdCheckCircle } from "react-icons/md";

export function SummaryItem({ label, isConfigured, detail }: { label: string; isConfigured: boolean; detail: string }) {
  return (
    <div className="flex items-start gap-2.5 py-1.5">
      {isConfigured ? <MdCheckCircle className="mt-0.5 shrink-0 text-sm text-emerald-400" /> : <MdCancel className="mt-0.5 shrink-0 text-sm text-slate-600" />}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[11px] font-medium text-slate-300">{label}</span>
          <span className={`max-w-[65%] break-words text-right text-[10px] leading-relaxed ${isConfigured ? "text-slate-400" : "text-slate-600"}`}>{detail}</span>
        </div>
      </div>
    </div>
  );
}
