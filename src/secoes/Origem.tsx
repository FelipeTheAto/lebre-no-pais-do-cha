const ficha = [
  ["Dramaturgia e atuação", "Luiza Barbosa"],
  ["Direção", "Lair Junior"],
  ["Bailarina e coreografia", "Emanuely Gonçalves"],
  ["Cenografia e iluminação", "Mateus Spindula"],
  ["Figurino", "Netty Soares"],
  ["Trilha e sonoplastia", "Luciano Veronese"],
  ["Maquiagem", "Tamilys Kristina"],
  ["Direção de produção", "Wanderson Henrique"],
  ["Psicólogo das rodas", "Rogério Melo"],
  ["Fotografia e vídeo", "Maycon Campos"],
];

const Origem = () => (
  <section className="secao palco corte origem">
    <div className="origem-cena">
      <img src="/img/luiza.webp" srcSet="/img/luiza-m.webp 1000w, /img/luiza.webp 1700w" sizes="(max-width: 760px) 150vw, 100vw" alt="A atriz de braços erguidos na cena final" loading="lazy" width="1700" height="1294" />
      <div className="origem-texto">
        <h2 className="titulo" data-entra>Da terapia <b>para o palco.</b></h2>
        <p>Luiza Barbosa escreveu a Lebre a partir de uma amizade que viveu e dos meses que levou para entender o que tinha acontecido.</p>
        <blockquote>
          <p>Essa não é uma história alegre, mas pode ser uma história feliz.</p>
          <footer>Luiza Barbosa, autora e atriz</footer>
        </blockquote>
      </div>
    </div>
    <div className="miolo">
      <dl className="ficha">
        {ficha.map(([f, n]) => <div key={f}><dt>{f}</dt><dd>{n}</dd></div>)}
      </dl>
      <p className="ficha-mais"><a href="/programa" className="ligacao">Ver o programa da peça</a></p>
    </div>
  </section>
);

export default Origem;
