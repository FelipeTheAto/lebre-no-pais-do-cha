"""Gera o SQL que carrega os municípios do IBGE (public/cidades) na tabela lebre.municipios.
Uso: python banco/carregar_municipios.py > municipios.sql"""
import json, pathlib, re, sys, unicodedata
sys.stdout.reconfigure(encoding="utf-8")
simples = lambda t: re.sub(r"\s+", " ", re.sub(r"['’-]", " ", unicodedata.normalize("NFD", t).encode("ascii", "ignore").decode().lower())).strip()
linhas = []
for f in sorted((pathlib.Path(__file__).parent.parent / "public/cidades").glob("*.json")):
    for n in json.loads(f.read_text(encoding="utf-8")):
        q = lambda x: "'" + x.replace("'", "''") + "'"
        linhas.append(f"({q(f.stem)},{q(n)},{q(simples(n))})")
print("insert into lebre.municipios (uf, nome, chave) values\n" + ",\n".join(linhas) + "\non conflict (uf, chave) do update set nome = excluded.nome;")
