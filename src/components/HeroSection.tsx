import { Fragment, useEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import fundo01 from "@/assets/fundo-01.png";
import Img from "@/components/Img";
import { midia } from "@/config/midia";
import { useMenosMovimento } from "@/config/movimento";

// ── BLECAUTE (animação de abertura) ────────────────────────────────
// 1. o texto entra · 2. "apagam" pisca como lâmpada falhando (CSS .lampada)
// 3. o palco escurece e sobra um foco de luz na Lebre (CSS .blecaute)
// 4. FRAGMENTADA se monta a partir de cacos, visível só onde a luz bate
//
// FOCO: centro e tamanho da poça de luz, em frações da imagem da Lebre
// (fx/fy = onde a Lebre está dentro do PNG; rx/ry = raio da luz).
const FOCO = { fx: 0.535, fy: 0.5, rx: 0.64, ry: 0.6 };
const LINHAS_FRAGMENTADA = [
  { texto: "FRA", recuo: "" },
  { texto: "GMEN", recuo: "ml-[-1rem] sm:ml-[-2rem] md:ml-[-3rem]" },
  { texto: "TADA", recuo: "ml-[1.5rem] sm:ml-[3rem] md:ml-[5rem]" },
];
const sorteia = (max: number) => Math.round((Math.random() * 2 - 1) * max);

const HeroSection = () => {
  const secao = useRef<HTMLElement>(null);
  const caixaLebre = useRef<HTMLDivElement>(null);
  const blecaute = useRef<HTMLDivElement>(null);
  const calmo = useMenosMovimento();

  // de onde cada letra de FRAGMENTADA "cai" antes de se encaixar
  const cacos = useMemo(
    () => LINHAS_FRAGMENTADA.map((l) => [...l.texto].map(() => ({ x: sorteia(140), y: sorteia(90), rotate: sorteia(28) }))),
    []
  );

  // a luz acompanha o mouse de leve (só no computador)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const luzX = useSpring(mouseX, { stiffness: 40, damping: 18 });
  const luzY = useSpring(mouseY, { stiffness: 40, damping: 18 });

  // posiciona o foco sobre a Lebre (e reposiciona quando a tela muda de tamanho)
  useEffect(() => {
    const sec = secao.current;
    const luz = blecaute.current;
    const img = caixaLebre.current?.querySelector("img");
    if (!sec || !luz || !img) return;
    const posiciona = () => {
      let x = 0, y = 0;
      let el: HTMLElement | null = img;
      while (el && el !== sec) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent as HTMLElement | null; }
      const w = img.offsetWidth, h = img.offsetHeight;
      // +60: a camada do blecaute passa 60px de cada borda (pra luz poder se mover)
      luz.style.setProperty("--sx", `${x + w * FOCO.fx + 60}px`);
      luz.style.setProperty("--sy", `${y + h * FOCO.fy + 60}px`);
      luz.style.setProperty("--rx", `${w * FOCO.rx}px`);
      luz.style.setProperty("--ry", `${h * FOCO.ry}px`);
    };
    posiciona();
    const observa = new ResizeObserver(posiciona);
    observa.observe(sec);
    observa.observe(img);
    return () => observa.disconnect();
  }, []);

  useEffect(() => {
    const sec = secao.current;
    if (!sec || calmo || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = sec.getBoundingClientRect();
      mouseX.set(((e.clientX - r.left) / r.width - 0.5) * 40);
      mouseY.set(((e.clientY - r.top) / r.height - 0.5) * 26);
    };
    const sai = () => { mouseX.set(0); mouseY.set(0); };
    sec.addEventListener("pointermove", move);
    sec.addEventListener("pointerleave", sai);
    return () => { sec.removeEventListener("pointermove", move); sec.removeEventListener("pointerleave", sai); };
  }, [calmo, mouseX, mouseY]);

  let letra = 0; // índice corrido das letras de FRAGMENTADA (escalona a montagem)

  return (
    <section ref={secao} className="relative min-h-screen flex items-center overflow-hidden bg-[hsl(200,7%,16%)]">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={fundo01}
          alt="Fundo texturizado laranja"
          className="w-full h-full object-cover"
          loading="eager" />

        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/80 via-brand-dark/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(200,7%,16%)] via-brand-dark/60 to-transparent" />
      </div>

      {/* Blecaute: escurece o palco e deixa a poça de luz na Lebre. Fica ACIMA de FRAGMENTADA (z-0)
          e ABAIXO do texto (z-10) — por isso FRAGMENTADA só aparece onde a luz bate. */}
      <motion.div
        ref={blecaute}
        aria-hidden="true"
        className={`blecaute ${calmo ? "blecaute-calmo" : ""} absolute -inset-[60px] z-[5] pointer-events-none`}
        style={{ x: luzX, y: luzY }} />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-12 md:py-20">
        <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-center">
          {/* Text */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-brand-lavender/80 font-display text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-4 md:mb-6">

              Monólogo Teatral
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.15] text-brand-lavender mb-6 md:mb-8 text-shadow-hero">

              O que acontece quando o chá <span className="font-cursive text-primary font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl">esfria</span> e as luzes da mesa mais famosa da literatura se <span className={`font-cursive text-primary ${calmo ? "" : "lampada"}`}>apagam</span>?
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-brand-lavender/90 text-base md:text-xl leading-relaxed mb-8 md:mb-10 max-w-2xl">

              Conheça a jornada da Lebre de Março: um monólogo <span className="font-cursive font-bold text-lg md:text-xl">visceral</span> sobre a dependência emocional em amizades e a busca para recuperar a própria <span className="font-cursive">voz</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">

              <a
                href="https://parallela.art.br/evento/lebre/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => { if (typeof fbq === 'function') fbq('track', 'InitiateCheckout'); }}
                className="cta-unstable inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 bg-accent text-accent-foreground font-display font-bold text-sm md:text-lg uppercase tracking-wider rounded-sm w-full sm:w-auto text-center">

                Garantir Minha Vaga Gratuita
              </a>



            </motion.div>
          </div>

          {/* Lebre image — floats over background + FRAGMENTADA */}
          <motion.div
            ref={caixaLebre}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end z-20 lg:order-last">

            <Img conf={midia.heroLebre} />

          </motion.div>
        </div>
      </div>

      {/* Large asymmetric FRAGMENTADA — behind Lebre, montada letra a letra */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1.5 }}
        aria-hidden="true"
        className="absolute -bottom-4 -right-8 md:right-4 lg:right-12 select-none pointer-events-none z-0">

        <p className="font-display text-[4rem] sm:text-[6rem] md:text-[12rem] lg:text-[16rem] font-extrabold text-brand-lavender/[0.12] leading-[0.8] tracking-[-0.04em]"
        style={{ transform: 'rotate(-6deg) translateX(10%)' }}>

          {LINHAS_FRAGMENTADA.map((linha, l) =>
          <Fragment key={linha.texto}>
              {l > 0 && <br />}
              <span className={linha.recuo}>
                {calmo ? linha.texto : [...linha.texto].map((c, i) => {
                const atraso = 3.1 + letra++ * 0.055;
                return (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0, ...cacos[l][i] }}
                    animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                    transition={{ delay: atraso, duration: 1.5, ease: [0.2, 0.8, 0.2, 1] }}>
                      {c}
                    </motion.span>);

              })}
              </span>
            </Fragment>
          )}
        </p>
      </motion.div>
    </section>);

};

export default HeroSection;
