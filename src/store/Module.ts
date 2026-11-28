import { create } from "zustand/react";

export interface Module {
  currentModule : ModuleName
  SetCurrentModule : (currentModule : ModuleName) => void
}


export type ModuleName = "geometry" | "material" | "support" |"mesh" |"load" |  "job"  

export const useWorkState = create<Module>((set)=>({
  currentModule : "geometry",
  SetCurrentModule : (currentModule : ModuleName)=> set({currentModule})
}));