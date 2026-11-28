import { useEffect, useMemo } from "react";
import { Bounds, GizmoHelper, GizmoViewport, Grid, OrbitControls, useBounds } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Mesh } from "./mesh/Mesh";
import { ModelRoot } from "./ModelRoot.tsx";
import { AxesModele } from "./axesHelper.tsx";
import { Legend } from "./Legend";
import { normesDeplacement } from "./colormap";
import { useModel } from "../../store/ModelStore.ts";

/** Recadre la caméra quand la géométrie change (pas à chaque rendu : l'utilisateur garde sa vue sinon). */
function RecadrerSur({ declencheur }: { declencheur: unknown }) {
  const bounds = useBounds();
  useEffect(() => {
    bounds.refresh().clip().fit();
  }, [bounds, declencheur]);
  return null;
}

export default function Viewport() {
  const currentModel = useModel();
  const g = currentModel.geometry;
  const result = currentModel.result;

  const taille = !g
    ? 100
    : (g.type === "pave" ? Math.max(g.longueur, g.largeur, g.hauteur) : Math.max(2 * g.rayon, g.hauteur)) * 1.3;

  const maxDeplacement = useMemo(() => (result ? normesDeplacement(result.deplacements).max : 0), [result]);

  return (
    <div className="relative h-full w-full">
      <Canvas camera={{ position: [-2.5, 2, 3], near: 0.01, far: 200 }} dpr={[1, 2]}>
        <color attach="background" args={["#181818"]} />

        {/* Éclairage : une ambiante faible + un ciel/sol + une directionnelle, pour que les faces se distinguent */}
        <ambientLight intensity={0.35} />
        <hemisphereLight args={["#ffffff", "#2b2b2b", 0.7]} />
        <directionalLight position={[3, 5, 2]} intensity={1.4} />

        {/* Sol : 1 carreau = 10 mm, 1 gros carreau = 100 mm. Légèrement SOUS y=0 pour ne pas
            z-fighter avec la face z=0 du solide. Repère monde three.js (Y-up), hors ModelRoot. */}
        <Grid
          position={[0, -0.002, 0]}
          args={[10, 10]}
          cellSize={0.1}
          sectionSize={1}
          cellThickness={0.6}
          sectionThickness={1.1}
          cellColor="#2e2e2e"
          sectionColor="#505050"
          fadeDistance={14}
          fadeStrength={1.5}
          infiniteGrid
        />

        {/* Le cadrage se fait sur le SOLIDE seul (les axes, plus grands, rétréciraient la vue) */}
        <Bounds margin={1.3}>
          <RecadrerSur declencheur={g} />
          {/* Tout le modèle passe par le ModelRoot : Z-up/mm -> Y-up/unités en UN SEUL endroit */}
          <ModelRoot>{currentModel && <Mesh model={currentModel} />}</ModelRoot>
        </Bounds>
        <ModelRoot>
          <AxesModele taille={taille} />
        </ModelRoot>

        {/* Le gizmo vit dans le repère three (Y-up) : ses axes sont donc X, Z (haut), -Y du BACKEND */}
        <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
          <GizmoViewport axisColors={["#ff3653", "#2c8fdf", "#0adb50"]} labels={["X", "Z", "−Y"]} hideNegativeAxes />
        </GizmoHelper>

        <OrbitControls makeDefault enableDamping />
      </Canvas>

      {result && <Legend max={maxDeplacement} />}
    </div>
  );
}
