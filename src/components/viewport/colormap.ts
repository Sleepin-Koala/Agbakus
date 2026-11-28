import { Color, SRGBColorSpace } from "three";

/**
 * UNE SEULE définition de la palette : utilisée par le mesh (vertex colors)
 * ET par la légende, pour que les deux montrent exactement les mêmes couleurs.
 * t = 0 -> vert (déplacement min), t = 1 -> rouge (déplacement max), via le jaune.
 */
export function couleurPourT(t: number, out = new Color()): Color {
  const k = Math.min(1, Math.max(0, t));
  return out.setHSL((1 - k) * 0.33, 1, 0.5, SRGBColorSpace);
}

/** Dégradé CSS (haut = max) pour la légende. */
export function cssDegrade(n = 8): string {
  return Array.from({ length: n }, (_, i) => couleurPourT(1 - i / (n - 1)).getStyle()).join(", ");
}

/** Normes ‖u‖ de chaque nœud + maximum (boucle, pas de Math.max(...tableau) : plante au-delà de ~100 000 nœuds). */
export function normesDeplacement(d: number[][]): { normes: Float32Array; max: number } {
  const normes = new Float32Array(d.length);
  let max = 0;
  for (let i = 0; i < d.length; i++) {
    const n = Math.hypot(d[i][0], d[i][1], d[i][2]);
    normes[i] = n;
    if (n > max) max = n;
  }
  return { normes, max };
}

/** Une couleur RGB par nœud, prête pour un attribut `color`. */
export function couleursNoeuds(d: number[][]): Float32Array {
  const { normes, max } = normesDeplacement(d);
  const arr = new Float32Array(d.length * 3);
  const c = new Color();
  for (let i = 0; i < d.length; i++) {
    couleurPourT(max > 0 ? normes[i] / max : 0, c);
    arr[3 * i] = c.r; arr[3 * i + 1] = c.g; arr[3 * i + 2] = c.b;
  }
  return arr;
}
