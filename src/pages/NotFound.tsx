import { useEffect } from "react";

const NotFound = () => {
  // página inexistente não deve aparecer no Google
  useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex";
    document.head.appendChild(m);
    document.title = "Página não encontrada | Lebre no País do Chá";
  }, []);
  return (
  <main className="avulsa">
    <img src="/img/logo-lavanda.svg" alt="Lebre no País do Chá" width="220" height="213" />
    <h1 className="titulo titulo-m">Essa cadeira <b>está vazia.</b></h1>
    <p>A página que você procurou não existe ou mudou de lugar.</p>
    <a href="/" className="botao">Voltar para a mesa</a>
  </main>
  );
};

export default NotFound;
