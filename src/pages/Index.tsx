import { useEntrada } from "@/rolagem";
import Topo from "@/secoes/Topo";
import Abertura from "@/secoes/Abertura";
import Historia from "@/secoes/Historia";
import Corpo from "@/secoes/Corpo";
import Filme from "@/secoes/Filme";
import Publico from "@/secoes/Publico";
import Roda from "@/secoes/Roda";
import Origem from "@/secoes/Origem";
import Lista from "@/secoes/Lista";
import Perguntas from "@/secoes/Perguntas";
import Rodape from "@/secoes/Rodape";

const Index = () => {
  useEntrada();
  return (
  <>
    <Topo />
    <main>
      <Abertura />
      <Historia />
      <Corpo />
      <Filme />
      <Publico />
      <Roda />
      <Origem />
      <Lista />
      <Perguntas />
    </main>
    <Rodape />
  </>
  );
};

export default Index;
