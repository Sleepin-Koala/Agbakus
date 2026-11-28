import { Vector3D, Encastrement } from "../types/core";

export function normalVersEncastrement(normal: Vector3D): Encastrement {
  // Valeur absolue pour comparer : une normale vaut toujours exactement
  // 1 ou -1 sur un seul axe pour les faces du pavé et du cylindre.
  const ax = Math.abs(normal.x);
  const ay = Math.abs(normal.y);
  const az = Math.abs(normal.z);

  if (ax >= ay && ax >= az) return { axe: "x", cote: normal.x > 0 ? "max" : "min" };
  if (ay >= az)             return { axe: "y", cote: normal.y > 0 ? "max" : "min" };
  return                          { axe: "z", cote: normal.z > 0 ? "max" : "min" };
}