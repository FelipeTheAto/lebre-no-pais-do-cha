import { useRef } from "react";
import { useEntrada } from "@/rolagem";

const Roda = () => {
  const ref = useRef<HTMLElement>(null);
  useEntrada(ref);
  return (
    <section ref={ref} className="secao pessego corte roda">
      <div className="miolo roda-grade">
        <div className="roda-texto">
          <h2 className="titulo">Quando a luz acende, <b>a conversa <span className="eco" data-eco="começa.">começa.</span></b></h2>
          <p>Depois de cada sessão, o público é convidado para uma roda com um psicólogo e a equipe da peça. É a hora de dar nome ao que o espetáculo mexeu.</p>
          <p>As sessões e as rodas têm <b>intérprete de LIBRAS</b>.</p>
        </div>
        <figure className="foto foto-vermelho roda-f1" data-entra><img src="/img/roda.webp" alt="Atriz, diretor e psicólogo conversam com o público, sentados no palco" loading="lazy" width="1800" height="1200" /></figure>
        <figure className="foto foto-oliva roda-f2" data-entra><img src="/img/encontro.webp" alt="A atriz segura a mão de uma espectadora no saguão do teatro" loading="lazy" width="1500" height="1000" /></figure>
        <figure className="foto roda-f3" data-entra><img src="/img/libras.webp" alt="Intérprete de LIBRAS durante a sessão" loading="lazy" width="1500" height="1000" /></figure>
      </div>
    </section>
  );
};

export default Roda;
