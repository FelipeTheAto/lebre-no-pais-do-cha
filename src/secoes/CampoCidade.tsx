import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ESTADOS } from "@/estados";

// Lista própria, e não <datalist>: em muitos celulares o datalist simplesmente não aparece.

// "francisco beltrao" e "Francisco Beltrão" são a mesma cidade
export const simples = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’-]/g, " ").replace(/\s+/g, " ").trim();

type Props = { uf: string; valor: string; muda: (v: string) => void; carregar: boolean };

const CampoCidade = ({ uf, valor, muda, carregar }: Props) => {
  const [cidades, setCidades] = useState<string[]>([]);
  const [falhou, setFalhou] = useState(false);
  const [aberta, setAberta] = useState(false);
  const [foco, setFoco] = useState(-1);
  const caixa = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const estado = ESTADOS.find(([s]) => s === uf)?.[1] ?? uf;

  // a lista só é baixada quando a pessoa chega ao formulário
  useEffect(() => {
    if (!carregar) return;
    let vale = true;
    setCidades([]);
    setFalhou(false);
    fetch(`/cidades/${uf}.json`).then((r) => r.json()).then((l) => { if (vale) setCidades(l); }).catch(() => { if (vale) setFalhou(true); });
    return () => { vale = false; };
  }, [uf, carregar]);

  const procura = simples(valor);
  const certa = useMemo(() => cidades.find((c) => simples(c) === procura), [cidades, procura]);
  const opcoes = useMemo(() => {
    if (!procura || certa) return cidades;
    const comeca: string[] = [], contem: string[] = [];
    for (const c of cidades) { const i = simples(c).indexOf(procura); if (i === 0) comeca.push(c); else if (i > 0) contem.push(c); }
    return [...comeca, ...contem];
  }, [cidades, procura, certa]);

  // conserta acento e maiúscula, e não deixa enviar cidade que não é daquele estado.
  // Se a lista não carregou (internet ruim), aceita o que a pessoa escreveu.
  useEffect(() => {
    if (certa && certa !== valor) muda(certa);
    campo.current?.setCustomValidity(!cidades.length || certa || !procura ? "" : `Escolha uma cidade da lista (estado: ${estado}).`);
  }, [certa, valor, procura, cidades, estado, muda]);

  // fecha ao tocar fora, só depois que o toque termina: fechar antes faz o formulário subir no meio do
  // toque, e ele cai fora do que a pessoa queria marcar
  useEffect(() => {
    if (!aberta) return;
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setTimeout(() => setAberta(false), 150); };
    document.addEventListener("pointerup", fora);
    return () => document.removeEventListener("pointerup", fora);
  }, [aberta]);

  const abre = () => {
    setAberta(true);
    setFoco(-1);
    // no celular o teclado cobre metade da tela: sobe o campo para a lista caber em cima dele
    if (window.matchMedia("(pointer: coarse)").matches) setTimeout(() => caixa.current?.scrollIntoView({ block: "start" }), 350);
  };
  const escolhe = (c: string) => { muda(c); setAberta(false); setFoco(-1); campo.current?.blur(); };

  const tecla = (e: KeyboardEvent) => {
    if (e.key === "Escape" || e.key === "Tab") { setAberta(false); return; }
    if (e.key === "Enter" && aberta && foco >= 0 && opcoes[foco]) { e.preventDefault(); escolhe(opcoes[foco]); return; }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    if (!aberta) { setAberta(true); return; }
    const n = Math.min(opcoes.length - 1, Math.max(0, foco + (e.key === "ArrowDown" ? 1 : -1)));
    setFoco(n);
    lista.current?.children[n]?.scrollIntoView({ block: "nearest" });
  };

  return (
    <div ref={caixa} className="campo-cidade">
      <label htmlFor="campo-cidade">Cidade</label>
      <input
        ref={campo} id="campo-cidade" name="cidade" required autoComplete="off" autoCorrect="off" spellCheck={false}
        placeholder="Digite e escolha" value={valor}
        role="combobox" aria-expanded={aberta} aria-controls="lista-cidades" aria-autocomplete="list"
        aria-activedescendant={foco >= 0 ? `cidade-${foco}` : undefined}
        onFocus={abre} onClick={() => setAberta(true)} onKeyDown={tecla}
        onChange={(e) => { muda(e.target.value); setAberta(true); setFoco(-1); if (lista.current) lista.current.scrollTop = 0; }}
      />
      {aberta && (opcoes.length > 0 ? (
        <ul ref={lista} id="lista-cidades" role="listbox" aria-label={`Cidades: ${estado}`}>
          {opcoes.map((c, i) => (
            <li key={c} id={`cidade-${i}`} role="option" aria-selected={i === foco || c === certa} className={i === foco ? "em-foco" : ""} onMouseDown={(e) => e.preventDefault()} onClick={() => escolhe(c)}>{c}</li>
          ))}
        </ul>
      ) : (
        <p className="cidade-aviso" role="status">
          {falhou ? "Escreva o nome da sua cidade." : cidades.length ? `Nenhuma cidade com esse nome. O estado está como ${estado}.` : "Carregando as cidades..."}
        </p>
      ))}
    </div>
  );
};

export default CampoCidade;
