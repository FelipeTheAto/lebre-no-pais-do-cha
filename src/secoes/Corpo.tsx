import { useRef, useState } from "react";
import { semMovimento, trecho, useRolagem } from "@/rolagem";
import { FANTASIA, REALIDADE } from "./fantasia-realidade";

// A palavra da marca inteira dá meia-volta: de pé se lê FANTASIA, virada se lê REALIDADE.
const Corpo = () => {
  const palavra = useRef<HTMLDivElement>(null);
  const [calmo] = useState(semMovimento);
  useRolagem(palavra, "passa", (p) => {
    const el = palavra.current;
    if (!el || calmo) return;
    const t = trecho(p, 0.42, 0.72);
    const s = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    el.style.setProperty("--giro", `${(180 * s).toFixed(2)}deg`);
    el.style.setProperty("--fant", (1 - 0.72 * s).toFixed(3));
    el.style.setProperty("--real", (0.28 + 0.72 * s).toFixed(3));
  });
  const foto = useRef<HTMLImageElement>(null);
  useRolagem(foto, "passa", (p) => { if (!calmo) foto.current?.style.setProperty("--perto", (1.13 - 0.13 * p).toFixed(4)); });
  return (
    <section className="secao palco corte corpo">
      <div className="miolo corpo-grade">
        <div ref={palavra} className="virada" role="img" aria-label="Fantasia, que de cabeça para baixo se lê Realidade">
          <svg viewBox="0 0 349.67 250.19" aria-hidden="true">
            <g className="v-real">{REALIDADE.map((d) => <path key={d.slice(0, 18)} d={d} />)}</g>
            <g className="v-fant">{FANTASIA.map((d) => <path key={d.slice(0, 18)} d={d} />)}</g>
          </svg>
        </div>
        <div className="corpo-texto">
          <h2 className="titulo titulo-m" data-entra>No palco, a Lebre <b>não está sozinha.</b></h2>
          <p>Uma bailarina acompanha a atriz do começo ao fim, como extensão da consciência dela. Enquanto uma dá voz ao texto, a outra dá corpo ao que não se consegue dizer.</p>
        </div>
      </div>
      <img ref={foto} className="corpo-foto" src="/img/as-duas.webp" srcSet="/img/as-duas-m.webp 1000w, /img/as-duas.webp 2000w" sizes="(max-width: 760px) 150vw, 100vw" alt="A atriz e a bailarina ajoelhadas lado a lado, uma olhando para a outra" loading="lazy" width="2000" height="1496" />
    </section>
  );
};

export default Corpo;
