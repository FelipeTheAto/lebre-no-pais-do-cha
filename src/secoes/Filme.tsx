import { useRef, useState } from "react";

const Filme = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const toca = () => { setTocando(true); video.current?.play(); video.current?.focus(); };
  return (
    <section id="filme" className="secao palco filme">
      <div className="miolo">
        <div className="filme-cabeca">
          <h2 className="titulo">Parecia <b>só um chá.</b></h2>
          <p>Um minuto da primeira temporada, com cenas do palco e a reação de quem estava na plateia.</p>
        </div>
        <div className="filme-quadro">
          <video ref={video} src="/filme/lebre-temporada.mp4" poster="/img/filme-capa.webp" preload="none" playsInline controls={tocando} onEnded={() => setTocando(false)} aria-label="Filme da primeira temporada da Lebre no País do Chá" />
          {!tocando && (
            <button type="button" className="filme-tocar" onClick={toca}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
              <span>Assistir com som</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Filme;
