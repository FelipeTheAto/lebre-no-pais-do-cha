import { useRef, useState, type FormEvent } from "react";
import { LISTA_ATIVA, THEATO } from "@/config";
import { useEntrada } from "@/rolagem";

const formataFone = (v: string) => {
  const n = v.replace(/\D/g, "").slice(0, 11);
  if (n.length < 3) return n;
  if (n.length < 8) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
  return `(${n.slice(0, 2)}) ${n.slice(2, n.length - 4)}-${n.slice(-4)}`;
};

const Lista = () => {
  const ref = useRef<HTMLElement>(null);
  useEntrada(ref);
  const [fone, setFone] = useState("");
  const [pronto, setPronto] = useState<null | { nome: string; cidade: string }>(null);

  const envia = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    // TESTE: nada sai do navegador enquanto LISTA_ATIVA for false (src/config.ts)
    setPronto({ nome: String(f.get("nome")).trim().split(" ")[0], cidade: String(f.get("cidade")).trim() });
  };

  return (
    <section ref={ref} id="lista" className="secao laranja corte lista">
      <img className="lista-xicara" src="/img/xicara-cha.webp" alt="" loading="lazy" width="1000" height="1472" />
      <div className="miolo lista-grade">
        <div className="lista-texto">
          <h2 className="titulo">Ainda <b>tem <span className="eco eco-claro" data-eco="chá.">chá.</span></b></h2>
          <p>A próxima temporada ainda não tem data. Deixe seu contato e a sua cidade, e a Lebre avisa você primeiro.</p>
        </div>

        <div className="lista-cartao">
          {pronto ? (
            <div className="lista-pronto" role="status">
              <h3>Sua xícara está guardada, {pronto.nome}.</h3>
              <p>Quando a Lebre marcar sessão perto de {pronto.cidade}, você fica sabendo primeiro.</p>
              {!LISTA_ATIVA && <p className="aviso-teste">Página de teste: este cadastro não foi guardado.</p>}
            </div>
          ) : (
            <form onSubmit={envia}>
              <label>Seu nome<input name="nome" required autoComplete="name" pattern=".*\S.*" /></label>
              <label>WhatsApp<input name="whatsapp" type="tel" inputMode="tel" required autoComplete="tel-national" placeholder="(45) 99999-9999" minLength={14} value={fone} onChange={(e) => setFone(formataFone(e.target.value))} /></label>
              <label>Sua cidade<input name="cidade" required autoComplete="address-level2" pattern=".*\S.*" /></label>
              <label className="aceite"><input type="checkbox" name="aceite" required /><span>Aceito receber avisos da Lebre no País do Chá pelo WhatsApp. Posso sair quando quiser.</span></label>
              <button type="submit" className="botao botao-cheio">Quero ser avisado</button>
              {!LISTA_ATIVA && <p className="aviso-teste">Página de teste: o cadastro ainda não é guardado.</p>}
            </form>
          )}
        </div>

        <p className="lista-convite">Quer levar a Lebre para a sua cidade, escola ou empresa? <a href={THEATO} target="_blank" rel="noopener noreferrer">Fale com a TheAto</a></p>
      </div>
    </section>
  );
};

export default Lista;
