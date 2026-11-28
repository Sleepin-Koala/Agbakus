export function SectionGroup({
  title,
  badge,
  children,
}: {
  title: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-slate-100">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/[0.07] pb-2.5">
        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">{title}</span>
        {badge ? <span className="rounded-full bg-blue-400/10 px-2 py-1 text-[10px] font-medium text-blue-300">{badge}</span> : null}
      </div>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
