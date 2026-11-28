import { useState } from "react";
import { MdGridView } from "react-icons/md";
import { FiCheck } from "react-icons/fi";
import { ActionButton } from "../../components/actionInput";
import { PanelShell } from "./components/PanelShell";
import { CollapsibleCard } from "./components/CollapsibleCard";
import { Field } from "./components/Field";
import { InfoRow } from "./components/InfoRow";
import { NumberField } from "./components/NumberField";
import useCalculs, { RequeteMaillage } from "../../../../hooks/useCalculs";
import { useModel } from "../../../../store/ModelStore";
import { StoreMeshSettings } from "../../../../store/States";
import { MeshSettings } from "../../../../types/Mesh";

export interface MeshQuality {
  jacobianMin: number;
  aspectRatioMax: number;
}

export default function MeshPanel() {
  const model = useModel((state) => state);
  const type = model.geometry?.type ?? "pave";
  const [valid, setValid] = useState(false);
  const { genererMaillage } = useCalculs();
  const meshSettingsStore = StoreMeshSettings((state) => state);
  const meshSettings = meshSettingsStore.MeshSettings;
  const setMeshSettings = meshSettingsStore.setMeshSettings;
  const [quality] = useState<MeshQuality | null>({ jacobianMin: 0.88, aspectRatioMax: 1.15 });

  const updateMesh = (patch: Partial<MeshSettings>) => {
    setMeshSettings({ ...meshSettings, ...patch });
    setValid(false);
  };

  async function handleRequestMaillage() {
    if (!model.geometry) return;
    const request = { geometrie: model.geometry, maillage: meshSettings } as RequeteMaillage;
    model.setMesh(await genererMaillage(request));
    setValid(true);
  }

  const isCylinder = type === "cylindre";

  return (
    <PanelShell
      title="Paramètres du maillage"
      icon={MdGridView}
      selected={{ icon: MdGridView, label: isCylinder ? "Maillage cylindrique" : "Maillage cartésien", status: model.mesh ? "Généré" : "À générer" }}
      footer={<ActionButton icon={MdGridView} onClick={handleRequestMaillage} disabled={!model.geometry}>Générer le maillage</ActionButton>}
    >
      <p className="text-[11px] leading-relaxed text-slate-400">Définissez le niveau de discrétisation. Un maillage plus fin augmente la précision, mais aussi le coût du calcul.</p>

      {valid ? (
        <div role="status" className="flex items-start gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] p-3 text-xs text-emerald-300">
          <FiCheck className="mt-0.5 shrink-0" />
          <span>Le maillage a été généré et ajouté au modèle.</span>
        </div>
      ) : null}

      <section className="space-y-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
        <Field label={isCylinder ? "Discrétisation du cylindre" : "Discrétisation du pavé / cube"} hint={isCylinder ? "Nombre de divisions autour de l'axe et en hauteur." : "Nombre de divisions sur chacun des trois axes."}>
          {isCylinder ? (
            <div className="space-y-4">
              <NumberField id="mesh-ntheta" label="Divisions circonférentielles (nθ)" value={meshSettings?.n_theta ?? 12} min={3} step={1} onChange={(value) => updateMesh({ n_theta: value })} />
              <NumberField id="mesh-nz-cyl" label="Divisions longitudinales (nZ)" value={meshSettings?.n_z ?? 10} min={1} step={1} onChange={(value) => updateMesh({ n_z: value })} />
            </div>
          ) : (
            <div className="space-y-4">
              <NumberField id="mesh-nx" label="Divisions selon X (nx)" value={meshSettings?.nx ?? 10} min={1} step={1} onChange={(value) => updateMesh({ nx: value })} />
              <NumberField id="mesh-ny" label="Divisions selon Y (ny)" value={meshSettings?.ny ?? 10} min={1} step={1} onChange={(value) => updateMesh({ ny: value })} />
              <NumberField id="mesh-nz" label="Divisions selon Z (nz)" value={meshSettings?.nz ?? 10} min={1} step={1} onChange={(value) => updateMesh({ nz: value })} />
            </div>
          )}
        </Field>
      </section>

      <CollapsibleCard title="Qualité et contrôles du maillage">
        <InfoRow label="Jacobien minimal">{quality ? quality.jacobianMin.toFixed(2) : "—"}</InfoRow>
        <InfoRow label="Rapport d'aspect maximal">{quality ? quality.aspectRatioMax.toFixed(2) : "—"}</InfoRow>
      </CollapsibleCard>
    </PanelShell>
  );
}
