const perguntas = [
  ["Quando é a próxima sessão?", "Ainda não há data aberta. Quem está na lista de aviso fica sabendo primeiro."],
  ["Precisa pagar?", "As seis sessões da primeira temporada foram gratuitas, com recursos da Política Nacional Aldir Blanc (PNAB). O formato das próximas será avisado junto com as datas."],
  ["É um monólogo? Vou só ouvir alguém falar?", "Só a Lebre fala, mas ela nunca está sozinha em cena. Você entra na cabeça da personagem enquanto ela tenta organizar os próprios pedaços, e a bailarina mostra com o corpo o que as palavras escondem."],
  ["Preciso ter lido Alice no País das Maravilhas?", "Não. A peça usa esse universo como metáfora para falar das nossas amizades. Se você já teve uma relação que drenou a sua energia, vai entender a Lebre."],
  ["Para que idade é?", "A partir de 14 anos. A peça dura cerca de 1h10, e a roda de conversa, de 30 a 40 minutos."],
];

const Perguntas = () => (
  <section id="perguntas" className="secao pessego corte perguntas">
    <div className="miolo perguntas-grade">
      <h2 className="titulo" data-entra>Antes do <b>primeiro gole.</b></h2>
      <div>
        {perguntas.map(([p, r]) => (
          <details key={p}>
            <summary>{p}</summary>
            <p>{r}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Perguntas;
