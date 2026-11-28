import { useState } from "react";
import { MdPlayArrow, MdRefresh, MdScience } from "react-icons/md";
import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";
import {  type Encastrement } from "../../../../types/core";
import { SectionGroup } from "./components/SectionGroup";
import { SummaryItem } from "./components/SummaryItem";
import { StoreMeshSettings } from "../../../../store/States";
import useCalculs, { RequeteSimulation } from "../../../../hooks/useCalculs";
import { useModel } from "../../../../store/ModelStore";

export default function JobPanel() {
  const { geometry, materiau, boundary, load, clean, setResult, mesh } = useModel((state) => state);
  const [isRunning, setIsRunning] = useState(false);
  const [jobSuccess, setJobSuccess] = useState(false);
  const [jobError, setJobError] = useState<string | null>(null);
  const meshSettings = StoreMeshSettings((state) => state.MeshSettings);
  const { lancerSimulation } = useCalculs();

  const getGeometryDetail = () => {
    if (!geometry) return "Non défini";
    if (geometry.type === "pave") return `Pavé · ${geometry.longueur} × ${geometry.largeur} × ${geometry.hauteur} mm`;
    return `Cylindre · R ${geometry.rayon} × H ${geometry.hauteur} mm`;
  };

  const getMaterialDetail = () => !materiau ? "Non défini" : `${materiau.nom} · E ${materiau.module_young} MPa`;
  const getMeshDetail = () => {
    if (!meshSettings) return "Non configuré";
    if (meshSettings.nx && meshSettings.ny && meshSettings.nz) return `${meshSettings.nx} × ${meshSettings.ny} × ${meshSettings.nz} divisions`;
    if (meshSettings.n_theta && meshSettings.n_z) return `${meshSettings.n_theta} × ${meshSettings.n_z} divisions`;
    return "Paramètres configurés";
  };
  const getBoundaryDetail = () => !boundary ? "Aucun appui défini" : `${boundary.type.toUpperCase()} · ${boundary.appui} · [${boundary.target.x}, ${boundary.target.y}, ${boundary.target.z}]`;
  const getLoadDetail = () => !load ? "Aucun chargement défini" : `${load.sollicitation} · ${load.value} N`;

  const configuredCount = [geometry, materiau, mesh, boundary, load].filter(Boolean).length;
  const isReady = configuredCount === 5;

  const handleRunSimulation = async () => {
    if (!isReady || isRunning || !geometry || !load || !boundary) return;
    setIsRunning(true);
    setJobError(null);
    setJobSuccess(false);

    try {
      const geometrie = geometry.type === "pave"
        ? { type: "pave", longueur: geometry.longueur, largeur: geometry.largeur, hauteur: geometry.hauteur }
        : { type: "cylindre", rayon: geometry.rayon, hauteur: geometry.hauteur };

      let encastrement: Encastrement = normalVersEncastrement(boundary.target);
      if (geometry.type === "cylindre") {
        encastrement = { axe: "z", cote: encastrement.axe === "z" ? encastrement.cote : "min" };
      }

      const payload = {
        geometrie,
        ...(meshSettings && { maillage: meshSettings }),
        materiau,
        sollicitation: load.sollicitation,
        charge: { valeur: load.value },
        encastrement,
      };

      const result = await lancerSimulation(payload as unknown as RequeteSimulation);
      setResult(result);
      setJobSuccess(true);
    } catch (error) {
      console.error("Erreur lors du calcul :", error);
      setJobError(error instanceof Error ? error.message : "Une erreur est survenue pendant le calcul.");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-[#11182b] text-slate-100">
      <header className="flex shrink-0 items-center gap-3 border-b border-white/[0.07] px-4 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300"><MdScience className="text-lg" /></span>
        <div className="min-w-0"><h2 className="text-[13px] font-semibold">Lancer la simulation</h2><p className="mt-0.5 text-[10px] text-slate-500">Vérification et calcul FEM</p></div>
      </header>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 [scrollbar-color:#334155_transparent] [scrollbar-width:thin]">
        <p className="text-[11px] leading-relaxed text-slate-400">Vérifiez les paramètres du modèle avant de lancer le calcul par éléments finis.</p>

        <SectionGroup title="État de préparation" badge={`${configuredCount}/5 étapes`}>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
            <div className="h-full rounded-full bg-blue-500 transition-all" style={{ width: `${(configuredCount / 5) * 100}%` }} />
          </div>
          <div className="divide-y divide-white/[0.05]">
            <SummaryItem label="Géométrie" isConfigured={Boolean(geometry)} detail={getGeometryDetail()} />
            <SummaryItem label="Matériau" isConfigured={Boolean(materiau)} detail={getMaterialDetail()} />
            <SummaryItem label="Maillage" isConfigured={Boolean(mesh)} detail={getMeshDetail()} />
            <SummaryItem label="Appuis" isConfigured={Boolean(boundary)} detail={getBoundaryDetail()} />
            <SummaryItem label="Chargement" isConfigured={Boolean(load)} detail={getLoadDetail()} />
          </div>
        </SectionGroup>

        {!isReady ? (
          <div className="flex items-start gap-2 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] p-3 text-[11px] leading-relaxed text-amber-200">
            <FiAlertCircle className="mt-0.5 shrink-0" />
            <span>Complétez les {5 - configuredCount} étape(s) manquante(s) pour pouvoir lancer la simulation.</span>
          </div>
        ) : null}

        {jobSuccess ? (
          <div role="status" className="flex items-start gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] p-3 text-xs text-emerald-300">
            <FiCheckCircle className="mt-0.5 shrink-0" /><span>Calcul terminé. Les résultats sont maintenant disponibles dans l'étape « Résultats ».</span>
          </div>
        ) : null}
        {jobError ? (
          <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-400/20 bg-red-400/[0.07] p-3 text-xs text-red-300">
            <FiAlertCircle className="mt-0.5 shrink-0" /><span>{jobError}</span>
          </div>
        ) : null}
      </div>

      <footer className="flex shrink-0 gap-2 border-t border-white/[0.07] bg-[#0d1425] p-4">
        <button type="button" onClick={() => { clean(); setJobSuccess(false); setJobError(null); }} title="Réinitialiser tout le modèle" aria-label="Réinitialiser tout le modèle" className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.10] bg-white/[0.03] text-slate-400 transition-colors hover:border-red-400/30 hover:bg-red-400/[0.07] hover:text-red-300">
          <MdRefresh className="text-lg" />
        </button>
        <button type="button" onClick={handleRunSimulation} disabled={!isReady || isRunning} className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-950/25 transition-colors hover:bg-blue-500 active:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400 disabled:shadow-none">
          <MdPlayArrow className="text-lg" />
          <span>{isRunning ? "Calcul en cours…" : "Lancer la simulation"}</span>
        </button>
      </footer>
    </div>
  );
}
function normalVersEncastrement(target: any): Encastrement {
  throw new Error("Function not implemented.");
}

