import { INSTAGRAM } from "@/config";
import { semMovimento, trocaAnimacoes } from "@/rolagem";

const Rodape = () => (
  <footer className="rodape">
    <div className="miolo">
      <div className="rodape-topo">
        <img src="/img/logo-grafite.svg" alt="Lebre no País do Chá" width="120" height="116" />
        <nav aria-label="Rodapé">
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@lebrenopaisdocha</a>
          <a href="/programa">Programa da peça</a>
          <a href="https://theato.com.br" target="_blank" rel="noopener noreferrer">TheAto Produções</a>
          <button type="button" onClick={trocaAnimacoes}>{semMovimento() ? "Ligar animações" : "Desligar animações"}</button>
        </nav>
      </div>
      <picture>
        <source media="(max-width: 760px)" srcSet="/img/chancelas-celular.webp" />
        <img className="chancelas" src="/img/chancelas.webp" alt="Produção: TheAto. Apoio: Cool Hall, Prefeitura de Cascavel, Cultura Cascavel, Unioeste, Município de Medianeira, Prefeitura de Toledo e Departamento de Cultura de Ouro Verde do Oeste. Realização: Cultura Paraná, Governo do Estado do Paraná, Sistema Nacional de Cultura, Política Nacional Aldir Blanc, Ministério da Cultura e Governo do Brasil." loading="lazy" />
      </picture>
      <p className="legal">Projeto aprovado pela Secretaria de Estado da Cultura – Governo do Paraná, com recursos da Política Nacional Aldir Blanc de Fomento à Cultura, Ministério da Cultura – Governo Federal.</p>
    </div>
  </footer>
);

export default Rodape;
