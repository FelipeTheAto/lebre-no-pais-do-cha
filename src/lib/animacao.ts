// Utilitários das animações de rolagem (A virada, O chá esfria).

export const LARANJA = [219, 119, 57];   // #DB7739
export const LAVANDA = [231, 228, 239];  // #E7E4EF

export const limita = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const entre = (a: number, b: number, t: number) => a + (b - a) * t;

// acelera e desacelera (cúbica): o movimento começa e termina macio
export const suave = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// cor intermediária entre duas cores RGB, já no formato "r,g,b" pra usar em rgba()
export const misturaCor = (de: number[], para: number[], t: number) =>
  de.map((v, i) => Math.round(entre(v, para[i], t))).join(",");
