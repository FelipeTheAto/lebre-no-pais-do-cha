import { useRef } from "react";
import { useEntrada } from "@/rolagem";

// Frases aprovadas no banco de frases do after movie. Nenhum nome vai para a tela.
const frases = [
  ["Senti uma pontada no peito.", "Cascavel"],
  ["Não estive passando por isso sozinha.", "Cascavel"],
  ["Minha filha adolescente se identificou.", "Cascavel"],
  ["Eu me vi muito na personagem.", "Cascavel"],
  ["Mais pessoas precisam ver isso.", "Toledo"],
];

const Publico = () => {
  const ref = useRef<HTMLElement>(null);
  useEntrada(ref);
  return (
    <>
      <section id="publico" className="palco plateia">
        <img src="/img/aplauso.webp" srcSet="/img/aplauso-m.webp 1000w, /img/aplauso.webp 2200w" sizes="(max-width: 760px) 160vw, 100vw" alt="As duas artistas de costas, agradecendo diante da plateia" loading="lazy" width="2200" height="1467" />
      </section>
      <section ref={ref} className="secao laranja corte publico">
        <i className="fio fio-vermelho" data-entra aria-hidden="true" />
        <div className="miolo">
          <h2 className="titulo">Mais de <b>1.100 pessoas</b> já se sentaram a esta mesa.</h2>
          <ul className="frases">
            {frases.map(([f, onde], i) => (
              <li key={f} className={`frase frase-${i + 1}`} data-entra>
                <q>{f}</q>
                <span>Quem assistiu em {onde}</span>
              </li>
            ))}
          </ul>
          <div className="publico-pe">
            <p>A primeira temporada passou por <b>Cascavel, Toledo, Anahy e Medianeira</b> em 2026, com seis sessões gratuitas e mais de 400 estudantes da rede pública na plateia.</p>
            <p>Foi assunto no <b>Ver Mais</b> (RIC Record), no <b>Vitrine Revista</b> (Tarobá), na <b>CGN</b>, na <b>Catve</b> e em <b>O Paraná</b>.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Publico;
