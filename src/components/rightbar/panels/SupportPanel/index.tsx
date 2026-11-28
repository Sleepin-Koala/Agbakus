import { useEffect, useRef, useState } from "react";
import { MdCategory } from "react-icons/md";
import { FiCheck, FiX ,FiMousePointer} from "react-icons/fi";
import { cx } from "../../components/cx";
import { HoldOnButton } from "../../components/HoldonButton";
import { SectionGroup } from "./components/SectionGroup";
import { useModel } from "../../../../store/ModelStore";
import { SetSelectBoundaryConditions } from "../../../../store/States";


export type LoadAxis = "x" | "y" | "z";
export type SupportKind = "encastre" | "pinned" | "rollerX" | "rollerY" | "rollerZ" | "symX" | "symY" | "symZ";
export interface SupportSettings {
  supports: Record<SupportKind, boolean>;
  force: { fx: number; fy: number; fz: number };
  pressure: { value: number; axis: LoadAxis; sign: 1 | -1 };
  gravity: { enabled: boolean; magnitude: number };
}
export interface SimulationModel { support: SupportSettings; }

const DEFAULT_MODEL: SimulationModel = {
  support: {
    supports: { encastre: true, pinned: false, rollerX: false, rollerY: false, rollerZ: false, symX: false, symY: false, symZ: false },
    force: { fx: 0, fy: -1000, fz: 0 },
    pressure: { value: 0.5, axis: "z", sign: -1 },
    gravity: { enabled: true, magnitude: 9.81 },
  },
};

const supports: Array<{ kind: SupportKind; label: string; description: string }> = [
  { kind: "encastre", label: "Encastrement", description: "Bloque tous les degrés de liberté." },
];

function FixedGlyph() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M4 4h12v8H4zM4 12l-2 3m5-3-2 3m5-3-2 3m5-3-2 3m5-3-2 3" />
    </svg>
  );
}

export default function SupportPanel() {
  const [model, setModel] = useState<SimulationModel>(DEFAULT_MODEL);
  const [valid, setValid] = useState(false);
  const boundaryState = SetSelectBoundaryConditions((state) => state);
  const currentModel = useModel((state) => state);
  const wasActive = useRef(false);
  const support = model.support;

  const setSupport = (kind: SupportKind, enabled: boolean) => {
    setModel((previous) => ({
      ...previous,
      support: { ...previous.support, supports: { ...previous.support.supports, [kind]: enabled } },
    }));
  };

  const activeCount = supports.filter((item) => support.supports[item.kind]).length;

  useEffect(() => {
    if (boundaryState.isActive) {
      wasActive.current = true;
    } else if (wasActive.current) {
      wasActive.current = false;
      if (currentModel.boundary) setValid(true);
    }
  }, [boundaryState.isActive, currentModel.boundary]);

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-[#11182b] text-slate-100">
      <header className="flex shrink-0 items-center gap-3 border-b border-white/[0.07] px-4 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300"><MdCategory className="text-lg" /></span>
        <div className="min-w-0"><h2 className="text-[13px] font-semibold">Conditions aux limites</h2><p className="mt-0.5 text-[10px] text-slate-500">Définition des appuis</p></div>
      </header>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 [scrollbar-color:#334155_transparent] [scrollbar-width:thin]">
        <p className="text-[11px] leading-relaxed text-slate-400">Définissez les zones de la pièce qui sont immobilisées. Vous pourrez ensuite sélectionner directement une face dans la vue 3D.</p>

        {valid ? (
          <div role="status" className="flex items-start gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] p-3 text-xs text-emerald-300"><FiCheck className="mt-0.5 shrink-0" /><span>La face sélectionnée est maintenant encastrée.</span></div>
        ) : null}

        <SectionGroup title="Type d'appui" badge={`${activeCount} actif`}>
          <ul className="space-y-2">
            {supports.map((item) => {
              const checked = support.supports[item.kind];
              return (
                <li key={item.kind}>
                  <label className={cx("flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors", checked ? "border-blue-500/40 bg-blue-500/[0.08]" : "border-white/[0.08] bg-[#0c1324] hover:border-white/[0.16]")}>
                    <input type="checkbox" checked={checked} onChange={(event) => setSupport(item.kind, event.target.checked)} className="mt-0.5 h-4 w-4 accent-blue-500" />
                    <span className={checked ? "text-blue-300" : "text-slate-500"}><FixedGlyph /></span>
                    <span className="min-w-0"><span className="block text-xs font-semibold text-slate-200">{item.label}</span><span className="mt-1 block text-[10px] leading-relaxed text-slate-500">{item.description}</span></span>
                  </label>
                </li>
              );
            })}
          </ul>
        </SectionGroup>

        <SectionGroup title="Sélection dans la vue 3D">
          <div className="flex items-start gap-2 rounded-lg bg-white/[0.035] p-3 text-[10px] leading-relaxed text-slate-400">
            <FiMousePointer className="mt-0.5 shrink-0 text-blue-300" />
            <span>Activez la sélection, puis cliquez sur la face à immobiliser dans la scène 3D.</span>
          </div>
          <HoldOnButton onActive={boundaryState.isActive} onClick={boundaryState.toogleActivation}>Sélectionner une face</HoldOnButton>
          <button type="button" onClick={() => { boundaryState.desactiver(); setValid(false); }} className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.10] bg-white/[0.025] px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-red-400/30 hover:bg-red-400/[0.06] hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
            <FiX /> Annuler la sélection
          </button>
        </SectionGroup>
      </div>
    </div>
  );
}
