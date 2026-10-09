import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useMenosMovimento } from "@/config/movimento";
import { LARANJA, LAVANDA, entre, limita, misturaCor, suave } from "@/lib/animacao";

// ── A VIRADA ───────────────────────────────────────────────────────
// Conforme a página desce, FANTASIA tomba de cabeça pra baixo e REALIDADE se
// endireita, sílaba por sílaba. Subindo a página, desvira.
//   inicio → em que ponto da virada (0 a 1) cada sílaba começa a girar
//   de/para → opacidade da cor antes e depois da virada
type Silaba = { texto: string; inicio: number; de: number; para: number; recuo: string };
const FANTASIA: Silaba[] = [
  { texto: "FAN", inicio: 0, de: 0.8, para: 0.3, recuo: "" },
  { texto: "TA", inicio: 0.08, de: 0.6, para: 0.2, recuo: "ml-2 sm:ml-4" },
  { texto: "SIA", inicio: 0.16, de: 0.8, para: 0.3, recuo: "ml-4 sm:ml-8" },
];
const REALIDADE: Silaba[] = [
  { texto: "REALI", inicio: 0.3, de: 0.3, para: 0.8, recuo: "" },
  { texto: "DADE", inicio: 0.38, de: 0.2, para: 0.65, recuo: "ml-2 sm:ml-4" },
];
const DURACAO_SILABA = 0.55; // fatia da virada que cada sílaba leva pra girar

const SilabaQueVira = ({ s, fantasia, virada, calmo }: { s: Silaba; fantasia: boolean; virada: MotionValue<number>; calmo: boolean }) => {
  const t = useTransform(virada, (p) => suave(limita((p - s.inicio) / DURACAO_SILABA)));
  const rotate = useTransform(t, (v) => (fantasia ? 0 : 180) + 180 * v);
  const scale = useTransform(t, (v) => 1 - 0.12 * Math.sin(Math.PI * v));
  const color = useTransform(t, (v) =>
    `rgba(${misturaCor(fantasia ? LARANJA : LAVANDA, fantasia ? LAVANDA : LARANJA, v)},${entre(s.de, s.para, v)})`
  );
  const parada = { rotate: fantasia ? 0 : 180, color: `rgba(${(fantasia ? LARANJA : LAVANDA).join(",")},${s.de})` };
  return (
    <motion.p
      className={`font-display text-2xl sm:text-4xl md:text-6xl font-bold ${s.recuo}`}
      style={calmo ? parada : { rotate, scale, color }}>
      {s.texto}
    </motion.p>);

};

const PersonificationSection = () => {
  const secao = useRef<HTMLElement>(null);
  const dualidade = useRef<HTMLDivElement>(null);
  const calmo = useMenosMovimento();

  // a virada acontece enquanto o bloco sobe de 85% a 35% da altura da tela
  const { scrollYProgress: rolagem } = useScroll({ target: dualidade, offset: ["center 0.85", "center 0.35"] });
  const virada = useSpring(rolagem, { stiffness: 120, damping: 28, restDelta: 0.0005 });

  // a linha do meio estica e acende no meio da virada
  const meio = useTransform(virada, (p) => Math.sin(Math.PI * p));
  const linhaEscala = useTransform(meio, (m) => 1 + 0.5 * m);
  const linhaCor = useTransform(meio, (m) => `rgba(${misturaCor(LAVANDA, LARANJA, m)},${0.2 + 0.35 * m})`);

  // DESLOCADA: cada linha do fundo desliza num ritmo diferente
  const { scrollYProgress: passagem } = useScroll({ target: secao, offset: ["start end", "end start"] });
  const desl1 = useTransform(passagem, [0, 1], [0, -80]);
  const desl2 = useTransform(passagem, [0, 1], [0, 60]);
  const desl3 = useTransform(passagem, [0, 1], [0, -36]);

  return (
    <section ref={secao} className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-b from-[hsl(200,7%,16%)] via-[hsl(200,7%,20%)] to-[hsl(200,7%,16%)]">
      {/* Decorative fragmented words */}
      <div className="absolute top-20 right-10 opacity-[0.06] hidden lg:block">
        <p className="font-display text-[10rem] font-extrabold leading-none" style={{ transform: 'rotate(3deg)' }}>
          <motion.span className="inline-block" style={calmo ? undefined : { x: desl1 }}>DESL</motion.span><br />
          <motion.span className="inline-block ml-16" style={calmo ? undefined : { x: desl2 }}>OCA</motion.span><br />
          <motion.span className="inline-block ml-8" style={calmo ? undefined : { x: desl3 }}>DA</motion.span>
        </p>
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl sm:text-3xl md:text-5xl font-bold mb-6 text-brand-lavender">

            Um diálogo entre o{" "}
            <span className="font-cursive text-primary font-extrabold text-3xl sm:text-4xl md:text-5xl">texto</span> e o{" "}
            <span className="font-cursive text-primary text-3xl sm:text-4xl md:text-5xl font-extrabold">corpo</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-base sm:text-xl md:text-2xl leading-relaxed text-brand-lavender/80 max-w-3xl mx-auto">

            No palco, a Lebre não está <span className="font-cursive text-2xl font-extrabold">sozinha</span>. Uma bailarina de jazz personifica a sua <span className="font-cursive text-primary">consciência</span>. Enquanto a protagonista fala, o movimento expressa a batalha silenciosa entre a razão e a emoção, preenchendo as lacunas onde as palavras <span className="font-cursive">falham</span>.
          </motion.p>

          {/* Visual separator */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent max-w-lg mx-auto" />


          {/* Duality visual — A virada */}
          <motion.div
            ref={dualidade}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="mt-12 flex items-center justify-center gap-12 md:gap-20">

            <div className="text-center">
              {FANTASIA.map((s) => <SilabaQueVira key={s.texto} s={s} fantasia virada={virada} calmo={calmo} />)}
            </div>
            <motion.div
              className="w-px h-20 sm:h-32 bg-brand-lavender/20"
              style={calmo ? undefined : { scaleY: linhaEscala, backgroundColor: linhaCor }} />
            <div className="text-center">
              {REALIDADE.map((s) => <SilabaQueVira key={s.texto} s={s} fantasia={false} virada={virada} calmo={calmo} />)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

};

export default PersonificationSection;
