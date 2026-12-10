import { useEffect, useState } from "react";

const links = [
  ["#historia", "A peça"],
  ["#filme", "O filme"],
  ["#publico", "Quem assistiu"],
  ["#perguntas", "Dúvidas"],
];

const Topo = () => {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const olha = () => {
      const h = document.getElementById("historia");
      setVisivel(!!h && h.getBoundingClientRect().top < 120);
    };
    olha();
    window.addEventListener("scroll", olha, { passive: true });
    return () => window.removeEventListener("scroll", olha);
  }, []);
  return (
    <header className={`topo ${visivel ? "topo-visivel" : ""}`}>
      <a href="#topo" className="topo-logo"><img src="/img/logo-lavanda.svg" alt="Lebre no País do Chá, voltar ao início" width="52" height="50" /></a>
      <nav aria-label="Seções da página">
        {links.map(([href, t]) => <a key={href} href={href}>{t}</a>)}
      </nav>
      <a href="#lista" className="botao botao-peq">Quero ser avisado</a>
    </header>
  );
};

export default Topo;
