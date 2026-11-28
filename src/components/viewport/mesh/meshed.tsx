import { useMemo } from "react";
import { couleursNoeuds } from "../colormap";
import { Mesh } from "../../../types/Mesh";

type MeshedProps = Mesh & {
  deplacements?: number[][]; // [[ux,uy,uz], ...] venant de /simulation (mm, réels)
  facteur?: number;          // amplification d'affichage
};

export function Meshed({ faces, noeuds, deplacements, facteur = 1 }: MeshedProps) {
  const simule = !!deplacements;

  // Positions INITIALES
  const positionsInitiales = useMemo(() => new Float32Array(noeuds.flat()), [noeuds]);

  // Positions DÉFORMÉES = noeud + facteur × déplacement
  const positionsDeformees = useMemo(() => {
    if (!deplacements) return positionsInitiales;
    const out = new Float32Array(noeuds.length * 3);
    for (let i = 0; i < noeuds.length; i++)
      for (let c = 0; c < 3; c++) out[3 * i + c] = noeuds[i][c] + facteur * deplacements[i][c];
    return out;
  }, [noeuds, deplacements, facteur, positionsInitiales]);

  // Une couleur par nœud (même palette que la légende)
  const couleurs = useMemo(() => (deplacements ? couleursNoeuds(deplacements) : null), [deplacements]);

  // Faces -> triangles (quad [a,b,c,d] -> [a,b,c] + [a,c,d], comme le dit le contrat)
  const indexTriangles = useMemo(() => {
    const idx: number[] = [];
    for (const f of faces) {
      idx.push(f[0], f[1], f[2]);
      if (f.length === 4) idx.push(f[0], f[2], f[3]);
    }
    return new Uint32Array(idx);
  }, [faces]);

  // Faces -> arêtes (les diagonales ne sont PAS tracées : on garde les arêtes du quad)
  const indexAretes = useMemo(() => {
    const idx: number[] = [];
    for (const f of faces)
      for (let i = 0; i < f.length; i++) idx.push(f[i], f[(i + 1) % f.length]);
    return new Uint32Array(idx);
  }, [faces]);

  return (
    <group>
      {/* Fantôme du solide initial, uniquement après simulation */}
      {simule && (
        <mesh renderOrder={1}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positionsInitiales, 3]} />
            <bufferAttribute attach="index" args={[indexTriangles, 1]} />
          </bufferGeometry>
          <meshBasicMaterial color="#9ca3af" transparent opacity={0.12} depthWrite={false} side={DoubleSize} />
        </mesh>
      )}

      {/* Nœuds : en pixels (sizeAttenuation=false), donc lisibles à toute échelle ; masqués après simulation */}
      {!simule && (
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positionsDeformees, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#ef4444" size={3} sizeAttenuation={false} />
        </points>
      )}

      {/* Faces. polygonOffset (le FLAG est indispensable) repousse les faces derrière les arêtes. */}
      <mesh key={couleurs ? "heatmap" : "plain"}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positionsDeformees, 3]} />
          <bufferAttribute attach="index" args={[indexTriangles, 1]} />
          {couleurs && <bufferAttribute attach="attributes-color" args={[couleurs, 3]} />}
        </bufferGeometry>
        <meshStandardMaterial
          color={couleurs ? "white" : "#bdbdbd"}
          vertexColors={!!couleurs}
          flatShading
          side={DoubleSide}
          polygonOffset
          polygonOffsetFactor={1}
          polygonOffsetUnits={1}
        />
      </mesh>

      {/* Arêtes du maillage */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positionsDeformees, 3]} />
          <bufferAttribute attach="index" args={[indexAretes, 1]} />
        </bufferGeometry>
        <lineBasicMaterial color="#000000" transparent opacity={0.35} />
      </lineSegments>
    </group>
  );
}
