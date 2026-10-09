import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionStyle } from "framer-motion";
import Img from "@/components/Img";
import FundoFoto from "@/components/FundoFoto";
import { midia } from "@/config/midia";
import { useMenosMovimento } from "@/config/movimento";
import { LARANJA, LAVANDA, entre, misturaCor, suave } from "@/lib/animacao";

// Os ícones de cada destaque vêm do painel (src/config/midia.ts → highlightIcone1/2/3).
const highlights = [
{
  conf: midia.highlightIcone1,
  title: "A Identificação",
  text: "Veja como as amizades podem se tornar espaços de abuso, impactando sua personalidade de forma devastadora."
},
{
  conf: midia.highlightIcone2,
  title: "A Ponte para a Realidade",
  text: "Rodas de conversa após as sessões com especialistas em saúde mental para transformar a metáfora em ferramenta prática."
},
{
  conf: midia.highlightIcone3,
  title: "Sua Voz de Volta",
  text: "Identifique dinâmicas de poder e retome o controle da sua própria história."
}];

// ── O CHÁ ESFRIA ───────────────────────────────────────────────────
// Sai vapor do "chá esfrie" e, enquanto a seção é lida, tudo perde o calor:
// o vapor some, a palavra passa do laranja pro lavanda e a foto vai perdendo a cor.
// O "calor" (1 = quente, 0 = frio) vira a variável CSS --calor da seção; o vapor,
// a foto e as xícaras leem dela (ver .vapor e .xicara-esfria no index.css).
const FILTRO_FOTO =
  "saturate(calc(.14 + .86 * var(--calor, 1))) brightness(calc(.78 + .22 * var(--calor, 1))) contrast(calc(1.06 - .06 * var(--calor, 1)))";

const Vapor = () =>
  <svg className="vapor" viewBox="0 0 60 30" preserveAspectRatio="none" aria-hidden="true">
    <path d="M12,30 C7,25 17,20 12,15 C7,10 16,5 12,0" />
    <path d="M28,30 C33,24 23,19 28,14 C33,9 24,4 29,0" />
    <path d="M44,30 C40,25 48,20 44,15 C40,10 47,6 44,2" />
  </svg>;


const MentalHealthSection = () => {
  const secao = useRef<HTMLElement>(null);
  const calmo = useMenosMovimento();

  // esfria do momento em que o título aparece até o fim da leitura da seção
  const { scrollYProgress } = useScroll({ target: secao, offset: ["start 0.55", "end 0.9"] });
  const esfriando = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.0005 });
  const calor = useTransform(esfriando, (p) => 1 - suave(p));
  const corCha = useTransform(calor, (h) => `rgba(${misturaCor(LARANJA, LAVANDA, 1 - h)},${entre(1, 0.55, 1 - h)})`);

  return (
    <motion.section
      ref={secao}
      className="relative overflow-hidden py-20 md:py-40 bg-[hsl(252,15%,12%)]"
      style={{ "--calor": calor } as MotionStyle}>
      {/* Foto integrada à esquerda (no lugar da Lebre) + scrim escurecendo o lado do texto */}
      <FundoFoto conf={midia.fotoSecao4} filtro={FILTRO_FOTO} />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mb-10 md:mb-14 ml-auto text-left sm:text-right">

          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold leading-tight text-brand-lavender">
            Não engula o que te <span className="font-cursive text-brand-red">consome</span>:{" "}
            <br className="hidden md:block" />
            aprenda a se levantar da mesa antes que o{" "}
            <span className="font-cursive relative inline-block whitespace-nowrap">
              {!calmo && <Vapor />}
              <motion.span className="text-primary" style={{ color: corCha }}>chá esfrie</motion.span>
            </span>.
          </h2>
        </motion.div>

        {/* Coluna esquerda vazia (mostra a foto) + texto/destaques à direita */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 items-start">
          <div className="hidden lg:block lg:col-span-5" />

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7">

            <p className="text-base md:text-xl text-brand-lavender/85 leading-relaxed mb-8 md:mb-10">
              Na nossa história, a <span className="font-cursive text-lg md:text-xl font-extrabold">Lebre de Março</span> foi expulsa da mesa do Chapeleiro e buscou refúgio em uma amizade perigosa com a <span className="font-cursive text-brand-red">Rainha de Copas</span>. O que parecia acolhimento revelou-se um jogo de <span className="font-cursive">controle</span> e manipulação emocional. A cena dá nome ao peso que você carrega em silêncio; a roda de conversa oferece o fôlego necessário para você aprender a <span className="font-cursive">soltá-lo</span>.
            </p>

            {/* Highlights with teacup images */}
            <div className="space-y-6 md:space-y-8">
              {highlights.map((item, i) =>
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="flex gap-4 md:gap-5 items-start"
                style={{ marginLeft: i > 0 ? `${i * 1.2}rem` : '0' }}>

                  {/* xícara pousa na mesa: cai inclinada, quica e assenta */}
                  <motion.div
                    className="xicara-esfria flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20"
                    initial={calmo ? false : { opacity: 0, y: -26, rotate: -14 }}
                    whileInView={calmo ? undefined : { opacity: [0, 1, 1, 1, 1], y: [-26, 3, 0, 0, 0], rotate: [-14, 6, -3, 1.2, 0] }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 1.1, delay: i * 0.18, times: [0, 0.45, 0.65, 0.82, 1], ease: "easeOut" }}>
                    <Img conf={item.conf} />
                  </motion.div>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold mb-1 text-brand-lavender">{item.title}</h3>
                    <p className="text-brand-lavender/70 leading-relaxed text-sm sm:text-base">{item.text}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>);

};

export default MentalHealthSection;
