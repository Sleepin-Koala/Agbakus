import { useState } from "react";
import { MdCategory, MdCheckCircle } from "react-icons/md";
import { FiCheck } from "react-icons/fi";
import { type GeometrySettings, DEFAULT_GEOMETRY_SETTINGS, type GeometryType } from "../../../../types/geometry";
import { ActionButton } from "../../components/actionInput";
import NumberField from "../../components/NumberField";
import { PanelIntro, Field } from "./components/PanelIntro";
import { PanelShell } from "./components/PanelShell";
import { SelectInput } from "./components/SelectInput";
import { useModel } from "../../../../store/ModelStore";

const TYPES: ReadonlyArray<{ value: GeometryType; label: string; intro: string }> = [
  { value: "pave", label: "Cube / Parallélépipède", intro: "Définissez les trois dimensions de la pièce." },
  { value: "cylindre", label: "Cylindre", intro: "Définissez le rayon et la hauteur du cylindre." },
];

type DimKey = "longueur" | "hauteur" | "largeur" | "rayon";
const DIMENSIONS: Record<GeometryType, ReadonlyArray<{ key: DimKey; label: string }>> = {
  pave: [
    { key: "longueur", label: "Longueur" },
    { key: "largeur", label: "Largeur" },
    { key: "hauteur", label: "Hauteur" },
  ],
  cylindre: [
    { key: "rayon", label: "Rayon" },
    { key: "hauteur", label: "Hauteur" },
  ],
};

export default function GeometryPanel() {
  const [settings, setSettings] = useState<GeometrySettings>(DEFAULT_GEOMETRY_SETTINGS);
  const [valid, setValid] = useState(false);
  const setGeometry = useModel((state) => state.setGeometry);
  const current = TYPES.find((item) => item.value === settings.type) ?? TYPES[0];

  const update = (patch: Partial<GeometrySettings>) => {
    setSettings((previous) => ({ ...previous, ...patch }));
    setValid(false);
  };

  const handleValidate = () => {
    setGeometry(settings);
    setValid(true);
  };

  return (
    <PanelShell
      title="Propriétés de la géométrie"
      icon={MdCategory}
      footer={<ActionButton icon={MdCheckCircle} onClick={handleValidate}>Valider la géométrie</ActionButton>}
    >
      <PanelIntro>Choisissez une forme de base, puis renseignez ses dimensions. La pièce apparaît dans la zone 3D.</PanelIntro>

      {valid ? (
        <div role="status" className="flex items-start gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] p-3 text-xs text-emerald-300">
          <FiCheck className="mt-0.5 shrink-0" />
          <span>Géométrie enregistrée dans le modèle.</span>
        </div>
      ) : null}

      <Field label="Type de géométrie">
        <SelectInput<GeometryType>
          ariaLabel="Type de géométrie"
          value={settings.type}
          onChange={(type) => update({ type })}
          options={TYPES.map(({ value, label }) => ({ value, label }))}
        />
      </Field>

      <section className="space-y-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
        <div className="space-y-1">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.11em] text-slate-300">Dimensions</h3>
          <PanelIntro>{current.intro}</PanelIntro>
        </div>
        {DIMENSIONS[settings.type].map((dimension) => (
          <NumberField
            key={dimension.key}
            id={`geo-${dimension.key}`}
            label={dimension.label}
            unit="mm"
            value={settings[dimension.key] || 0}
            min={0.1}
            step={0.5}
            minMessage="La dimension doit être supérieure à 0."
            onChange={(value) => update({ [dimension.key]: value })}
          />
        ))}
      </section>
    </PanelShell>
  );
}
