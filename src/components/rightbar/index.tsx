import { useEffect } from "react";
import GeometryPanel from "./panels/GeometryPanel";
import MaterialPanel from "./panels/MaterialPanel";
import SupportPanel from "./panels/SupportPanel";
import JobPanel from "./panels/JobPanel";
import LoadPanel from "./panels/LoadPanel/LoadPanel";
import MeshPanel from "./panels/MeshPanel";
import useCalculs from "../../hooks/useCalculs";
import { useWorkState } from "../../store/Module";

export default function Rightbar() {
  const { getMateriaux } = useCalculs();
  const currentWorkState = useWorkState((state) => state.currentModule);

  useEffect(() => {
    getMateriaux();
  }, []);

  const renderPanel = () => {
    switch (currentWorkState) {
      case "geometry": return <GeometryPanel />;
      case "material": return <MaterialPanel />;
      case "support": return <SupportPanel />;
      case "load": return <LoadPanel />;
      case "mesh": return <MeshPanel />;
      case "job": return <JobPanel />;
      default: return (
        <div className="flex h-full items-center justify-center p-6 text-center text-sm text-slate-500">
          Sélectionnez une étape dans le panneau de navigation.
        </div>
      );
    }
  };

  return (
    <aside className="h-full min-h-0 w-80 min-w-[320px] shrink-0 overflow-hidden border-l border-white/[0.07] bg-[#11182b] text-slate-100">
      {renderPanel()}
    </aside>
  );
}
