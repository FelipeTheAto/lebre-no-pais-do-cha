import { useEffect, useRef, useState, type FormEvent } from "react";
import { ESTADOS } from "@/estados";
import { INSTAGRAM, LISTA, THEATO } from "@/config";

const formataFone = (v: string) => {
  const n = v.replace(/\D/g, "").slice(0, 11);
  if (n.length < 3) return n;
  if (n.length < 8) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
  return `(${n.slice(0, 2)}) ${n.slice(2, n.length - 4)}-${n.slice(-4)}`;
};

// "francisco beltrao" e "Francisco Beltrão" são a mesma cidade
const simples = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’-]/g, " ").replace(/\s+/g, " ").trim();

const Lista = () => {
  const [fone, setFone] = useState("");
  const [uf, setUf] = useState("PR");
  const [cidade, setCidade] = useState("");
  const [cidades, setCidades] = useState<string[]>([]);
  const [carregar, setCarregar] = useState(false);
  const campoCidade = useRef<HTMLInputElement>(null);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [pronto, setPronto] = useState<null | { nome: string; cidade: string }>(null);

  // a lista de cidades só é baixada quando a pessoa chega ao formulário
  useEffect(() => {
    if (!carregar) return;
    let vale = true;
    setCidades([]);
    fetch(`/cidades/${uf}.json`).then((x) => x.json()).then((l) => { if (vale) setCidades(l); }).catch(() => undefined);
    return () => { vale = false; };
  }, [uf, carregar]);

  const achaCidade = () => cidades.find((c) => simples(c) === simples(cidade));
  const confereCidade = () => {
    const certa = achaCidade();
    if (certa && certa !== cidade) setCidade(certa);
    // se a lista não carregou (sem internet boa), aceita o que a pessoa escreveu
    campoCidade.current?.setCustomValidity(!cidades.length || certa || !cidade.trim() ? "" : "Não achamos essa cidade nesse estado. Confira o estado ou escolha uma da lista.");
    return certa ?? cidade.trim();
  };
  useEffect(() => { confereCidade(); }, [cidades, cidade]); // eslint-disable-line react-hooks/exhaustive-deps

  // o cartão encolhe depois do envio: traz a confirmação para o meio da tela
  const aviso = useRef<HTMLDivElement>(null);
  useEffect(() => { if (pronto) aviso.current?.scrollIntoView({ block: "center" }); }, [pronto]);

  const envia = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enviando) return;
    const f = new FormData(e.currentTarget);
    const nome = String(f.get("nome")).trim();
    const certa = confereCidade();
    setErro("");
    setEnviando(true);
    const espera = new AbortController();
    const limite = setTimeout(() => espera.abort(), 15000);
    try {
      const resp = await fetch(LISTA.url, {
        method: "POST",
        signal: espera.signal,
        headers: { "Content-Type": "application/json", apikey: LISTA.chave },
        body: JSON.stringify({ nome, whatsapp: fone, estado: uf, cidade: certa, aceite: f.get("aceite") === "on", origem: location.hostname, site: String(f.get("site") ?? "") }),
      });
      const r = await resp.json();
      if (resp.ok && r.ok === true) setPronto({ nome: nome.split(" ")[0], cidade: `${certa} (${uf})` });
      else if (r.motivo === "dados") setErro("Algum dado não passou. Confira o nome, o WhatsApp com DDD e a cidade.");
      else if (r.motivo === "calma") setErro("Muita gente chegando ao mesmo tempo. Espere alguns minutos e tente de novo.");
      else throw new Error("resposta inesperada");
    } catch {
      setErro("Não deu para guardar seu contato agora. Confira a internet e tente de novo.");
    } finally {
      clearTimeout(limite);
      setEnviando(false);
    }
  };

  return (
    <section id="lista" className="secao laranja corte lista">
      <div className="lista-copa" aria-hidden="true"><img data-entra className="lista-xicara" src="/img/xicara-cha.webp" alt="" loading="lazy" width="1000" height="1472" /></div>
      <div className="miolo lista-grade">
        <div className="lista-texto">
          <h2 className="titulo" data-entra>Ainda <b>tem <span className="eco eco-claro" data-entra data-eco="chá.">chá.</span></b></h2>
          <p>A próxima temporada ainda não tem data. Deixe seu contato e a sua cidade, e a Lebre avisa você primeiro.</p>
        </div>

        <div className="lista-cartao">
          {pronto ? (
            <div ref={aviso} className="lista-pronto" role="status">
              <h3>Sua xícara está guardada, {pronto.nome}.</h3>
              <p>Quando a Lebre marcar sessão perto de {pronto.cidade}, você fica sabendo primeiro.</p>
            </div>
          ) : (
            <form onSubmit={envia} onFocus={() => setCarregar(true)}>
              <label>Seu nome<input name="nome" required autoComplete="name" pattern=".*\S.*" /></label>
              <label>WhatsApp<input name="whatsapp" type="tel" inputMode="tel" required autoComplete="tel-national" placeholder="(45) 99999-9999" minLength={14} value={fone} onChange={(e) => setFone(formataFone(e.target.value))} /></label>
              <div className="lugar">
                <label>Estado<select name="estado" required autoComplete="address-level1" value={uf} onChange={(e) => { setUf(e.target.value); setCidade(""); }}>
                  {ESTADOS.map(([s, n]) => <option key={s} value={s}>{n}</option>)}
                </select></label>
                <label>Cidade<input ref={campoCidade} name="cidade" list="cidades" required autoComplete="off" placeholder="Digite e escolha" value={cidade} onChange={(e) => setCidade(e.target.value)} /></label>
                <datalist id="cidades">{cidades.map((c) => <option key={c} value={c} />)}</datalist>
              </div>
              <label className="aceite"><input type="checkbox" name="aceite" required /><span>Aceito receber avisos da Lebre no País do Chá pelo WhatsApp. Posso sair quando quiser.</span></label>
              <div className="isca" aria-hidden="true"><label>Site<input name="site" tabIndex={-1} autoComplete="off" /></label></div>
              <button type="submit" className="botao botao-cheio" disabled={enviando}>{enviando ? "Guardando..." : "Quero ser avisado"}</button>
              {erro && <p className="erro" role="alert">{erro}</p>}
              <p className="uso">Seu contato só serve para avisar das sessões da Lebre. Para sair da lista, chame a gente no <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>.</p>
            </form>
          )}
        </div>

        <p className="lista-convite">Quer levar a Lebre para a sua cidade, escola ou empresa? <a href={THEATO} target="_blank" rel="noopener noreferrer">Fale com a TheAto</a></p>
      </div>
    </section>
  );
};

export default Lista;
