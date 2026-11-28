import * as React from "react";
import { useState } from "react";
import { MdCheckCircle, MdDeleteOutline, MdBolt } from "react-icons/md";
import { FiCheck } from "react-icons/fi";
import { SectionGroup } from "./components/SectionGroup";
import { useModel } from "../../../../store/ModelStore";
import { Sollicitation } from "../../../../types/Load";

const SOLLICITATIONS: Array<{ id: Sollicitation; label: string; aide: string }> = [
  { id: "traction", label: "Traction", aide: "Tire la face libre, le long de l'axe d'encastrement." },
  { id: "compression", label: "Compression", aide: "Pousse la face libre vers l'encastrement." },
  { id: "cisaillement", label: "Cisaillement", aide: "Fait glisser la face libre, perpendiculairement à l'encastrement." },
];

export default function LoadPanel() {
  const { load, setLoad } = useModel((state) => state);
  const [value, setValue] = useState<number>(load?.value ?? 1000);
  const [target, setTarget] = useState({ x: load?.target.x ?? 0, y: load?.target.y ?? -1, z: load?.target.z ?? 0 });
  const [sollicitation, setSollicitation] = useState<Sollicitation>(load?.sollicitation ?? "traction");
  const [saved, setSaved] = useState(false);

  const handleAxisChange = (axis: "x" | "y" | "z", rawValue: string) => {
    const number = Number.parseFloat(rawValue);
    setTarget((previous) => ({ ...previous, [axis]: Number.isNaN(number) ? 0 : number }));
    setSaved(false);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setLoad({ type: "force", sollicitation, value, target });
    setSaved(true);
  };

  const handleClear = () => {
    setLoad({ type: "force", sollicitation: "compression", value: 0, target: { x: 0, y: 0, z: 0 } });
    setValue(1000);
    setTarget({ x: 0, y: 0, z: 1 });
    setSaved(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex h-full min-h-0 w-full flex-col bg-[#11182b] text-slate-100">
      <header className="flex shrink-0 items-center gap-3 border-b border-white/[0.07] px-4 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300"><MdBolt className="text-lg" /></span>
        <div className="min-w-0"><h2 className="text-[13px] font-semibold">Chargement</h2><p className="mt-0.5 text-[10px] text-slate-500">Définition des efforts appliqués</p></div>
      </header>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 [scrollbar-color:#334155_transparent] [scrollbar-width:thin]">
        <p className="text-[11px] leading-relaxed text-slate-400">Définissez la force appliquée sur la pièce, son type et son vecteur de direction.</p>

        {saved ? <div role="status" className="flex items-start gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] p-3 text-xs text-emerald-300"><FiCheck className="mt-0.5 shrink-0" /><span>Le chargement a été appliqué au modèle.</span></div> : null}

        <SectionGroup title="Intensité et nature" badge={load ? "Configuré" : "À configurer"}>
          <div className="space-y-1.5">
            <label htmlFor="load-value" className="text-xs font-medium text-slate-300">Intensité de la force</label>
            <div className="flex overflow-hidden rounded-lg border border-white/[0.10] bg-[#0c1324] focus-within:border-blue-500">
              <input id="load-value" type="number" min="0" step="any" value={value} onChange={(event) => { setValue(Number.parseFloat(event.target.value) || 0); setSaved(false); }} className="w-full min-w-0 bg-transparent px-3 py-2 text-[13px] font-mono text-slate-100 outline-none" placeholder="Ex. : 1000" />
              <span className="flex items-center border-l border-white/[0.08] bg-white/[0.025] px-3 text-[11px] text-slate-500">N</span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-medium text-slate-300">Type de sollicitation</span>
            <div className="grid grid-cols-3 gap-1.5">
              {SOLLICITATIONS.map((item) => {
                const active = sollicitation === item.id;
                return (
                  <button key={item.id} type="button" onClick={() => { setSollicitation(item.id); setSaved(false); }} aria-pressed={active} className={`rounded-lg border px-1.5 py-2 text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${active ? "border-blue-500/50 bg-blue-500/15 text-blue-200" : "border-white/[0.08] bg-[#0c1324] text-slate-400 hover:border-white/[0.16] hover:text-slate-200"}`}>
                    {item.label}
                  </button>
                );
              })}
            </div>
            <p className="rounded-lg bg-white/[0.035] px-3 py-2 text-[10px] leading-relaxed text-slate-500">{SOLLICITATIONS.find((item) => item.id === sollicitation)?.aide}</p>
          </div>
        </SectionGroup>

        <SectionGroup title="Vecteur de direction">
          <p className="text-[10px] leading-relaxed text-slate-500">Indiquez la direction de la force selon les axes du repère.</p>
          <div className="grid grid-cols-3 gap-2">
            {(["x", "y", "z"] as const).map((axis) => (
              <div key={axis} className="space-y-1.5">
                <label htmlFor={`load-axis-${axis}`} className={`block text-center text-[10px] font-bold uppercase ${axis === "x" ? "text-red-400" : axis === "y" ? "text-emerald-400" : "text-sky-400"}`}>{axis}</label>
                <input id={`load-axis-${axis}`} type="number" step="any" value={target[axis]} onChange={(event) => handleAxisChange(axis, event.target.value)} className="w-full rounded-lg border border-white/[0.10] bg-[#0c1324] px-2 py-2 text-center text-xs font-mono tabular-nums text-slate-100 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15" />
              </div>
            ))}
          </div>
        </SectionGroup>
      </div>

      <footer className="flex shrink-0 gap-2 border-t border-white/[0.07] bg-[#0d1425] p-4">
        {load ? <button type="button" onClick={handleClear} title="Supprimer le chargement" aria-label="Supprimer le chargement" className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.10] bg-white/[0.03] text-slate-400 transition-colors hover:border-red-400/30 hover:bg-red-400/[0.07] hover:text-red-300"><MdDeleteOutline className="text-lg" /></button> : null}
        <button type="submit" className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-950/25 transition-colors hover:bg-blue-500 active:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
          {saved ? <><MdCheckCircle className="text-base" /><span>Chargement appliqué</span></> : <><MdBolt className="text-base" /><span>Appliquer le chargement</span></>}
        </button>
      </footer>
    </form>
  );
}
