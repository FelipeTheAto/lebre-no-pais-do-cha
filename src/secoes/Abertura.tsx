import { useEffect, useRef, useState } from "react";
import { limita, semMovimento, trecho, trocaAnimacoes, useRolagem } from "@/rolagem";

// Onde está o olho dentro da imagem lebre-olho.webp (frações da largura e da altura)
const OLHO = { x: 0.283, y: 0.457, raio: 0.026 };
// Onde está o rosto dentro da foto lebre-deitada.webp: é ele que aparece primeiro, dentro do olho
const ROSTO = { x: 0.46, y: 0.35 };

// A pessoa entra pelo olho da lebre e cai no palco.
const Abertura = () => {
  const secao = useRef<HTMLElement>(null);
  const quadro = useRef<HTMLDivElement>(null);
  const caixa = useRef<HTMLDivElement>(null);
  const lebre = useRef<HTMLImageElement>(null);
  const foto = useRef<HTMLImageElement>(null);
  const med = useRef({ raioOlho: 20, raioTotal: 1500, dx: 0, dy: 0 });
  const [calmo] = useState(semMovimento);

  const mede = () => {
    const q = quadro.current, l = lebre.current, cx = caixa.current;
    if (!q || !l || !cx) return;
        const x = cx.offsetLeft + l.offsetWidth * OLHO.x;
    const y = cx.offsetTop + l.offsetHeight * OLHO.y;
    q.style.setProperty("--ex", `${x}px`);
    q.style.setProperty("--ey", `${y}px`);
    // quanto a foto precisa andar para o rosto começar em cima do olho
    const f = foto.current;
    let dx = 0, dy = 0;
    if (f && f.offsetWidth) {
      const [ox, oy] = getComputedStyle(f).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
      const esc = Math.max(f.offsetWidth / 2200, f.offsetHeight / 1467);
      const lw = 2200 * esc, lh = 1467 * esc;
      // a foto começa ampliada em 1,14 a partir de 45% / 35% (ver .ab-palco img)
      const amplia = (v: number, o: number) => o + (v - o) * 1.14;
      dx = x - amplia((f.offsetWidth - lw) * ox + lw * ROSTO.x, f.offsetWidth * 0.45);
      dy = y - amplia((f.offsetHeight - lh) * oy + lh * ROSTO.y, f.offsetHeight * 0.35);
    }
    med.current = {
      dx, dy,
      raioOlho: l.offsetWidth * OLHO.raio,
      raioTotal: Math.hypot(Math.max(x, q.offsetWidth - x), Math.max(y, q.offsetHeight - y)) + 4,
    };
  };

  useEffect(() => {
    mede();
    const ro = new ResizeObserver(mede);
    if (quadro.current) ro.observe(quadro.current);
    if (lebre.current) ro.observe(lebre.current);
    return () => ro.disconnect();
  }, []);

  // a lebre acompanha o mouse com o olho (no toque, o olho passeia sozinho: ver .ab-pupila)
  useEffect(() => {
    const q = quadro.current, cx = caixa.current;
    if (!q || !cx || calmo || !window.matchMedia("(pointer: fine)").matches) return;
    cx.classList.add("segue");
    const olha = (e: PointerEvent) => {
      const r = q.getBoundingClientRect();
      const ex = parseFloat(q.style.getPropertyValue("--ex")) + r.left, ey = parseFloat(q.style.getPropertyValue("--ey")) + r.top;
      const dx = e.clientX - ex, dy = e.clientY - ey, d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 260);
      cx.style.setProperty("--olhax", ((dx / d) * f).toFixed(3));
      cx.style.setProperty("--olhay", ((dy / d) * f).toFixed(3));
    };
    window.addEventListener("pointermove", olha, { passive: true });
    return () => window.removeEventListener("pointermove", olha);
  }, [calmo]);

  useRolagem(secao, "preso", (p) => {
    const q = quadro.current;
    if (!q) return;
    const k = trecho(p, 0.01, 0.52);
    const { raioOlho, raioTotal } = med.current;
    const r = k <= 0 ? 0 : raioOlho * Math.min(1, k * 8) + (raioTotal - raioOlho) * Math.pow(k, 1.9);
    q.style.setProperty("--r", `${r.toFixed(1)}px`);
    if (!calmo) q.style.setProperty("--zoom", (1 + 0.5 * Math.pow(k, 1.6)).toFixed(4));
    q.style.setProperty("--texto", limita(1 - k * 2.6).toFixed(3));
    q.style.setProperty("--sombra", trecho(p, 0.34, 0.52).toFixed(3));
    q.style.setProperty("--pergunta", trecho(p, 0.46, 0.62).toFixed(3));
    const ida = trecho(p, 0.18, 0.52);
    const volta = 1 - ida * ida * (3 - 2 * ida);
    q.style.setProperty("--dx", `${(med.current.dx * volta).toFixed(1)}px`);
    q.style.setProperty("--dy", `${(med.current.dy * volta).toFixed(1)}px`);
    // o chá esfria: com a pergunta na tela, a cena vai perdendo a cor e a luz
    q.style.setProperty("--calor", (1 - trecho(p, 0.66, 1)).toFixed(3));
    q.style.setProperty("--foto", (1.14 - 0.14 * trecho(p, 0.01, 0.75)).toFixed(4));
    q.classList.toggle("no-palco", k > 0.45);
  });

  return (
    <section ref={secao} id="topo" className="abertura">
      <div ref={quadro} className="ab-quadro">
        <div className="ab-marca">
          <div className="ab-recorte" aria-hidden="true" />
          <div ref={caixa} className="ab-lebre">
            <div className="ab-zoom"><div className="ab-cabeca">
            <img className="ab-corpo" ref={lebre} src="/img/lebre-olho.webp" alt="Ilustração de uma lebre com chá vermelho escorrendo do olho" width="1500" height="2125" {...{ fetchpriority: "high" }} onLoad={mede} />
            <div className="ab-fio" aria-hidden="true" />
            <div className="ab-olho" aria-hidden="true"><img src="/img/olho-iris.webp" alt="" /><img className="ab-pupila" src="/img/olho-pupila.webp" alt="" /></div>
            </div></div>
          </div>
          <div className="ab-texto">
            <h1><img src="/img/logo-lavanda.svg" alt="Lebre no País do Chá" width="790" height="766" /></h1>
            <p>Teatro e dança sobre a amizade que faz a gente se perder para caber no mundo do outro.</p>
            <div className="ab-acoes">
              <a href="#lista" className="botao">Quero ser avisado</a>
              <a href="#filme" className="ligacao">Ver o filme</a>
              {calmo && <button type="button" className="ligacao" onClick={trocaAnimacoes}>Ligar animações</button>}
            </div>
          </div>
        </div>
        <div className="ab-palco">
          <img ref={foto} src="/img/lebre-deitada.webp" srcSet="/img/lebre-deitada-m.webp 1000w, /img/lebre-deitada.webp 2200w" sizes="(max-width: 760px) 170vw, 100vw" alt="A Lebre de Março deitada no piso xadrez do palco, com o rosto apoiado na mão" />
          <h2>O que acontece quando <b>o chá esfria</b> e as luzes da mesa mais famosa da literatura <b>se apagam?</b></h2>
        </div>
      </div>
    </section>
  );
};

export default Abertura;
