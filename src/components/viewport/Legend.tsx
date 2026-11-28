import { cssDegrade } from "./colormap";

const fmt = (v: number) => (v === 0 ? "0" : v.toExponential(2));

/** Légende de la carte de couleurs. Les déplacements du contrat sont en mm. */
export function Legend({ max }: { max: number }) {
  return (
    <div className="pointer-events-none absolute bottom-6 left-6 rounded-lg bg-black/55 p-3 text-xs text-neutral-200 backdrop-blur-sm">
      <div className="mb-2 font-medium">Déplacement ‖u‖ (mm)</div>
      <div className="flex gap-2">
        <div className="h-36 w-3 rounded" style={{ background: `linear-gradient(to bottom, ${cssDegrade()})` }} />
        <div className="flex flex-col justify-between font-mono">
          <span>{fmt(max)}</span>
          <span>{fmt(max / 2)}</span>
          <span>0</span>
        </div>
      </div>
    </div>
  );
}
