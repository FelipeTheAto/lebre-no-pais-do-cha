import { useEffect, useRef, useState } from "react";
import { semMovimento } from "@/rolagem";

const Filme = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const previa = useRef<HTMLVideoElement>(null);
  const [calmo] = useState(semMovimento);
  // a prévia muda só carrega e só toca enquanto está na tela
  useEffect(() => {
    const v = previa.current;
    if (!v) return;
    const olho = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => undefined); else v.pause(); }, { threshold: 0.2 });
    olho.observe(v);
    return () => olho.disconnect();
  }, [tocando]);
  const toca = () => { setTocando(true); video.current?.play(); video.current?.focus(); };
  return (
    <section id="filme" className="secao palco filme">
      <div className="miolo">
        <div className="filme-cabeca">
          <h2 className="titulo" data-entra>Parecia <b>só um chá.</b></h2>
          <p>Um minuto da primeira temporada, com cenas do palco e a reação de quem estava na plateia.</p>
        </div>
        <div className="filme-quadro">
          <video ref={video} src="/filme/lebre-temporada.mp4" poster="/img/filme-capa.webp" preload="none" playsInline controls={tocando} onEnded={() => setTocando(false)} aria-label="Filme da primeira temporada da Lebre no País do Chá" />
          {!tocando && !calmo && <video ref={previa} className="filme-previa" src="/filme/previa.mp4" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />}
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
