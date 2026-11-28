import { useEffect, useMemo, useState } from "react";
import { CylinderGeometry } from "three";
import { Edges } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { NORMAL_COLOUR } from "../../../store/core";
import { useModel } from "../../../store/ModelStore";
import { SetSelectBoundaryConditions } from "../../../store/States";

// Les 3 "groupes" de faces d'un CylinderGeometry de three.js
const FACE_COTE = 0; // surface latérale
const FACE_HAUT = 1; // disque z = hauteur
const FACE_BAS = 2;  // disque z = 0

export function RawCylinderMesh({ rayon, hauteur }: { rayon: number; hauteur: number }) {
  const [hoveredFace, setHoveredFace] = useState<number | null>(null);

  const setBoundary = useModel((s) => s.setBoundary);
  const isActive = SetSelectBoundaryConditions((s) => s.isActive);
  const toogleActivation = SetSelectBoundaryConditions((s) => s.toogleActivation);

  // Géométrie alignée sur le z BACKEND : on tourne la GÉOMÉTRIE, pas le mesh
  const geometrie = useMemo(() => {
    const g = new CylinderGeometry(rayon, rayon, hauteur, 48);
    g.rotateX(Math.PI / 2);         // axe Y -> axe Z
    g.translate(0, 0, hauteur / 2); // base à z = 0
    return g;
  }, [rayon, hauteur]);

  useEffect(() => () => geometrie.dispose(), [geometrie]);

  function handleClick(e: ThreeEvent<MouseEvent>) {
    e.stopPropagation();
    if (!isActive || !e.face) return;

    const index = e.face.materialIndex;
    if (index === FACE_COTE) return; // le contrat n'accepte que l'axe z pour un cylindre

    setBoundary({
      type: "encastrement",
      appui: "face",
      target: { x: 0, y: 0, z: index === FACE_HAUT ? 1 : -1 },
    });
    toogleActivation();
    setHoveredFace(null);
  }

  function handleMove(e: ThreeEvent<PointerEvent>) {
    const index = e.face?.materialIndex ?? null;
    setHoveredFace(index === FACE_COTE ? null : index);
  }

  return (
    <mesh
      geometry={geometrie}
      onClick={handleClick}
      onPointerMove={handleMove}
      onPointerOut={() => setHoveredFace(null)}
    >
      {[FACE_COTE, FACE_HAUT, FACE_BAS].map((index) => (
        <meshStandardMaterial
          key={index}
          attach={`material-${index}`}
          color={isActive && index === hoveredFace ? "#37568c" : NORMAL_COLOUR}
        />
      ))}
      {/* seuil 15° : seuls les bords des disques sont tracés, pas les facettes du côté */}
      <Edges color="#111111" threshold={15} />
    </mesh>
  );
}
