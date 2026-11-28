import { useEffect, useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { MdRestartAlt, MdScience, MdTune, MdVerified } from "react-icons/md";
import { FiCheck } from "react-icons/fi";
import { ActionButton } from "../../components/actionInput";
import { NumberField } from "./components/NumberField";
import { PanelShell } from "./components/PanelShell";
import { SectionLabel } from "./components/SectionLabel";
import { SelectInput } from "./components/SelectInput";
import useCalculs from "../../../../hooks/useCalculs";
import { useModel } from "../../../../store/ModelStore";
import { Materiau } from "../../../../types/Materiau";

function SecondaryButton({ icon: Icon, onClick, children }: {
  icon?: IconType; onClick?: () => void; children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.10] bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/[0.18] hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
    >
      {Icon ? <Icon aria-hidden className="text-base" /> : null}
      {children}
    </button>
  );
}

export default function MaterialPanel() {
  const { materiaux, getMateriaux } = useCalculs();
  const [selectedNom, setSelectedNom] = useState("");
  const [valid, setValid] = useState(false);

  useEffect(() => { getMateriaux(); }, [getMateriaux]);
  useEffect(() => {
    if (materiaux?.length && !selectedNom) setSelectedNom(materiaux[0].nom);
  }, [materiaux, selectedNom]);

  const currentMateriau: Materiau | undefined = (materiaux || []).find((material) => material.nom === selectedNom)
    || (materiaux?.length ? materiaux[0] : undefined);
  const setMateriau = useModel((state) => state.setMateriau);

  const handleApply = () => {
    if (!currentMateriau) return;
    setMateriau(currentMateriau);
    setValid(true);
  };

  const handleReset = () => {
    if (materiaux?.length) setSelectedNom(materiaux[0].nom);
    setValid(false);
  };

  const materialOptions = (materiaux || []).map((material) => ({ value: material.nom, label: material.nom }));

  return (
    <PanelShell
      title="Propriétés du matériau"
      icon={MdScience}
      footer={
        <div className="space-y-2">
          <ActionButton icon={MdVerified} onClick={handleApply} disabled={!currentMateriau}>Appliquer le matériau</ActionButton>
          <SecondaryButton icon={MdRestartAlt} onClick={handleReset}>Rétablir la sélection</SecondaryButton>
        </div>
      }
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MdScience aria-hidden className="text-lg text-blue-300" />
          <span className="text-xs font-semibold text-slate-200">Définition du matériau</span>
        </div>
        <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-blue-300">Isotrope</span>
      </div>

      {valid ? (
        <div role="status" className="flex items-start gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] p-3 text-xs text-emerald-300">
          <FiCheck className="mt-0.5 shrink-0" />
          <span>Les propriétés de {currentMateriau?.nom ?? "ce matériau"} sont appliquées au modèle.</span>
        </div>
      ) : null}

      <div className="space-y-2">
        <SectionLabel>Bibliothèque de matériaux</SectionLabel>
        <SelectInput<string>
          ariaLabel="Sélection du matériau"
          value={selectedNom}
          onChange={(value) => { setSelectedNom(value); setValid(false); }}
          options={materialOptions}
          disabled={!materialOptions.length}
        />
        <p className="text-[10px] leading-relaxed text-slate-500">Choisissez un matériau pour consulter ses constantes physiques et élastiques.</p>
      </div>

      <section className="space-y-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
        <div className="flex items-center gap-2 border-b border-white/[0.07] pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300"><MdTune /></span>
          <h3 className="text-[11px] font-semibold text-slate-200">Constantes physiques et élastiques</h3>
        </div>
        <NumberField id="mat-density" label="Masse volumique (ρ)" unit="kg/m³" step={10} value={currentMateriau?.masse_volumique ?? 0} />
        <NumberField id="mat-E" label="Module d'Young (E)" unit="MPa" step={0.5} value={currentMateriau?.module_young ?? 0} />
        <NumberField id="mat-nu" label="Coefficient de Poisson (ν)" unit="sans dimension" step={0.01} value={currentMateriau?.coefficient_poisson ?? 0} />
        <NumberField id="mat-yield" label="Limite d'élasticité (σᵧ)" unit="MPa" step={5} value={currentMateriau?.limite_elastique ?? 0} />
        <NumberField id="mat-alpha" label="Dilatation thermique (α)" unit="10⁻⁶ / K" step={0.1} value={0} disabled />
      </section>
    </PanelShell>
  );
}
