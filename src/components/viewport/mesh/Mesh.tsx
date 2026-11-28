import { calculerFacteur } from "../../../domain/factor";
import { normalVersEncastrement } from "../../../domain/utils";
import { ModelStore } from "../../../store/ModelStore";
import { BoundaryOverlay } from "../BoundaryOverlay";
import { CubeSimple } from "./cube";
import { RawCylinderMesh } from "./Cylinder";
import { Meshed } from "./meshed";

function Corps({ model }: { model: ModelStore }) {
  const { geometry, mesh, result } = model;
  if (!geometry) return null;

  // Priorité 1 : résultat de simulation (noeuds, faces, deplacements cohérents entre eux)
  if (result) {
    return (
      <Meshed
        faces={result.faces}
        noeuds={result.noeuds}
        deplacements={result.deplacements}
        // facteur auto : voir domain/factor
        facteur={calculerFacteur(result.noeuds, result.deplacements)}
      />
    );
  }

  // Priorité 2 : maillage seul
  if (mesh) return <Meshed faces={mesh.faces} noeuds={mesh.noeuds} />;

  // Priorité 3 : aperçu brut
  switch (geometry.type) {
    case "pave":
      return <CubeSimple X={geometry.longueur} Y={geometry.largeur} Z={geometry.hauteur} />;
    case "cylindre":
      return <RawCylinderMesh rayon={geometry.rayon} hauteur={geometry.hauteur} />;
    default:
      return null;
  }
}

export function Mesh({ model }: { model: ModelStore }) {
  const { geometry, boundary } = model;
  if (!geometry) return null;
  const enc = boundary ? normalVersEncastrement(boundary.target) : null;

  return (
    <>
      <Corps model={model} />
      {/* La face encastrée reste visible à TOUS les stades (aperçu, maillage, déformée) */}
      {enc && <BoundaryOverlay geometrie={geometry} axe={enc.axe} cote={enc.cote} />}
    </>
  );
}
