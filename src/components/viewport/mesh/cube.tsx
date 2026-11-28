import { useState } from "react";
import { Edges } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { NORMAL_COLOUR } from "../../../store/core";
import { useModel } from "../../../store/ModelStore";
import { SetSelectBoundaryConditions } from "../../../store/States";

/**
 * Aperçu du pavé, en repère BACKEND (mm) : x de 0 à X, y de 0 à Y, z de 0 à Z.
 * La face encastrée n'est plus colorée ici : c'est BoundaryOverlay qui l'affiche,
 * à partir du store (une seule source de vérité, visible aussi après maillage/simulation).
 */
export function CubeSimple({ X, Y, Z }: { X: number; Y: number; Z: number }) {
  const [hoveredFace, setHoveredFace] = useState<number | null>(null);

  const setBoundary = useModel((s) => s.setBoundary);
  const isActive = SetSelectBoundaryConditions((s) => s.isActive);
  const toogleActivation = SetSelectBoundaryConditions((s) => s.toogleActivation);

  function handleFaceClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    if (!isActive || !event.face) return;

    // face.normal est en repère LOCAL du mesh (aucune rotation ici) = repère backend.
    // "+ 0" transforme -0 en 0 pour ne pas stocker de -0 dans le store.
    const n = event.face.normal;
    setBoundary({ type: "encastrement", appui: "face", target: { x: n.x + 0, y: n.y + 0, z: n.z + 0 } });

    toogleActivation();
    setHoveredFace(null);
  }

  function handleMove(event: ThreeEvent<PointerEvent>) {
    setHoveredFace(event.face?.materialIndex ?? null);
  }

  return (
    // boxGeometry est CENTRÉE : on décale de la moitié sur les TROIS axes pour
    // que le sommet soit à l'origine, comme le pavé du backend.
    <mesh
      position={[X / 2, Y / 2, Z / 2]}
      onClick={handleFaceClick}
      onPointerMove={handleMove}
      onPointerOut={() => setHoveredFace(null)}
    >
      <boxGeometry args={[X, Y, Z]} />
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <meshStandardMaterial
          key={index}
          attach={`material-${index}`}
          color={isActive && index === hoveredFace ? "#37568c" : NORMAL_COLOUR}
          flatShading
        />
      ))}
      <Edges color="#111111" threshold={15} />
    </mesh>
  );
}
