import type { ReactNode } from "react";

/** 1 unité de scène = 100 mm (donc une barre de 100 mm fait 1 unité). */
export const ECHELLE_MM = 0.01;

/**
 * ModelRoot — POINT UNIQUE de conversion de repère.
 *
 * Dedans  : coordonnées BACKEND (Z-up, mm), telles que dans le contrat d'échange.
 * Dehors  : coordonnées THREE.JS (Y-up, unités de scène).
 *
 * - rotation -PI/2 sur X : z backend -> y three (le modèle se dresse), y backend -> -z three.
 * - scale 0.01           : 100 mm -> 1 unité de scène (ce n'est PAS mm -> m, qui serait 0.001).
 *
 * RÈGLE D'OR : ne JAMAIS convertir les axes ailleurs. Nœuds, déplacements et normales
 * du backend s'utilisent TELS QUELS à l'intérieur de ce groupe.
 */
export function ModelRoot({ children }: { children: ReactNode }) {
  return (
    <group rotation={[-Math.PI / 2, 0, 0]} scale={ECHELLE_MM}>
      {children}
    </group>
  );
}
