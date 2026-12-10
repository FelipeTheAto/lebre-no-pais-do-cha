import { useRef } from "react";
import { useEntrada } from "@/rolagem";

const Historia = () => {
  const ref = useRef<HTMLElement>(null);
  useEntrada(ref);
  return (
    <section ref={ref} id="historia" className="secao pessego corte historia">
      <i className="fio fio-vermelho" data-entra aria-hidden="true" />
      <div className="miolo">
        <h2 className="titulo">Você conhece a história. <b>Mas nunca a viu por este <span className="eco" data-eco="ângulo.">ângulo.</span></b></h2>

        <div className="hist-grade">
          <div className="hist-texto">
            <p>A Lebre de Março sempre esteve ali, na ponta da mesa, servindo chá e rindo das piadas que ninguém mais achava graça. Até o dia em que a mesa virou, o chá derramou e ela se viu sem lugar, sem convite, sem rumo.</p>
            <p>Na Rainha de Copas, ela encontra o que parece um recomeço. Atenção, presença, uma xícara cheia. Aos poucos, o acolhimento vira controle.</p>
            <p className="destaque">A Rainha oferece o reino inteiro, desde que a Lebre abra mão de si mesma.</p>
          </div>
          <figure className="foto foto-vermelho hist-f1" data-entra>
            <img src="/img/casaco.webp" alt="Em cena, a Lebre de casaco laranja em pé sobre um banco e a bailarina deitada no chão" loading="lazy" width="1800" height="1200" />
          </figure>
          <figure className="foto foto-oliva hist-f2" data-entra>
            <img src="/img/poltrona.webp" alt="A Lebre ao lado da poltrona verde, diante da mesa de toalha vermelha" loading="lazy" width="1800" height="1200" />
          </figure>
        </div>
      </div>

      <div className="chas">
        <div className="cha cha-oliva" data-entra>
          <div><h3>Camomila</h3><p>Calma e acolhimento. O que a Lebre busca.</p></div>
        </div>
        <div className="cha cha-vermelho" data-entra>
          <div><h3>Hibisco</h3><p>Intensidade e calor. O que a Rainha oferece, e que queima.</p></div>
        </div>
      </div>
    </section>
  );
};

export default Historia;
