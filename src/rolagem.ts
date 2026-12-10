// Movimento ligado à rolagem, sem biblioteca: tudo parte da posição do elemento na tela.
import { useEffect, useRef, type RefObject } from "react";

export const limita = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const trecho = (p: number, ini: number, fim: number) => limita((p - ini) / (fim - ini));

export const semMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Chama `pinta(p)` a cada quadro de rolagem.
 *   preso  → p vai de 0 a 1 enquanto o bloco alto passa pela tela (para quadros com position: sticky)
 *   passa  → p vai de 0 (o topo do bloco entra por baixo) a 1 (a base sai por cima)
 */
export const useRolagem = (ref: RefObject<HTMLElement>, modo: "preso" | "passa", pinta: (p: number) => void) => {
  const fn = useRef(pinta);
  fn.current = pinta;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let quadro = 0;
    const roda = () => {
      quadro = 0;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      const p = modo === "preso" ? -r.top / Math.max(1, r.height - h) : (h - r.top) / (h + r.height);
      fn.current(limita(p));
    };
    const pede = () => { if (!quadro) quadro = requestAnimationFrame(roda); };
    roda();
    window.addEventListener("scroll", pede, { passive: true });
    window.addEventListener("resize", pede);
    return () => {
      window.removeEventListener("scroll", pede);
      window.removeEventListener("resize", pede);
      cancelAnimationFrame(quadro);
    };
  }, [ref, modo]);
};

/** Marca com .visto, uma vez só, cada elemento com [data-entra] dentro do bloco. */
export const useEntrada = (ref: RefObject<HTMLElement>) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const alvos = el.querySelectorAll("[data-entra]");
    const olho = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); olho.unobserve(e.target); } }),
      { threshold: 0.25 }
    );
    alvos.forEach((a) => olho.observe(a));
    return () => olho.disconnect();
  }, [ref]);
};
