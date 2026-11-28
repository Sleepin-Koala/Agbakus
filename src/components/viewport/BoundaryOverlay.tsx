import { useMemo } from "react";
import { DoubleSide, Float32BufferAttribute, BufferGeometry } from "three";

type Axe = "x" | "y" | "z";
type Geometrie =
  | { type: "pave"; longueur: number; largeur: number; hauteur: number }
  | { type: "cylindre"; rayon: number; hauteur: number };

/** Contour (coordonnées BACKEND, mm) de la face portant l'encastrement. */
function contourFace(g: Geometrie, axe: Axe, cote: "min" | "max"): [number, number, number][] | null {
  if (g.type === "pave") {
    const D = [g.longueur, g.largeur, g.hauteur];
    const a = "xyz".indexOf(axe), b = (a + 1) % 3, c = (a + 2) % 3;
    const pt = (u: number, v: number) => {
      const p: [number, number, number] = [0, 0, 0];
      p[a] = cote === "min" ? 0 : D[a]; p[b] = u * D[b]; p[c] = v * D[c];
      return p;
    };
    return [pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)];
  }
  if (axe !== "z") return null; // le contrat n'accepte que z pour un cylindre
  const z = cote === "min" ? 0 : g.hauteur, n = 48;
  return Array.from({ length: n }, (_, i) => {
    const t = (2 * Math.PI * i) / n;
    return [g.rayon * Math.cos(t), g.rayon * Math.sin(t), z] as [number, number, number];
  });
}

/**
 * Surbrillance de la face encastrée. Dérivée UNIQUEMENT du store (axe/côté) :
 * visible sur l'aperçu, le maillage ET la déformée (le calcul n'a pas lieu sur la
 * face déformée : l'encastrement ne bouge pas, donc l'overlay reste valable).
 */
export function BoundaryOverlay({ geometrie, axe, cote }: { geometrie: Geometrie; axe: Axe; cote: "min" | "max" }) {
  const pts = useMemo(() => contourFace(geometrie, axe, cote), [geometrie, axe, cote]);
  const geo = useMemo(() => {
    if (!pts) return null;
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pts.flat(), 3));
    const idx: number[] = [];
    for (let i = 1; i < pts.length - 1; i++) idx.push(0, i, i + 1); // éventail (polygone convexe)
    g.setIndex(idx);
    return g;
  }, [pts]);
  if (!pts || !geo) return null;

  return (
    <group>
      <mesh geometry={geo} renderOrder={2}>
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.55} side={DoubleSide}
          depthWrite={false} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} />
      </mesh>
      <lineLoop renderOrder={3}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[new Float32Array(pts.flat()), 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#f59e0b" />
      </lineLoop>
    </group>
  );
}
