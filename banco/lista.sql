-- Lista de aviso da Lebre no País do Chá (Supabase, projeto "theato", São Paulo).
-- A página só consegue chamar entrar_na_lista(). Ninguém lê a lista pela internet:
-- as tabelas ficam no esquema "lebre", que a API não expõe, e a cópia exige a chave secreta.

create schema if not exists lebre;
revoke all on schema lebre from public, anon, authenticated;

create table if not exists lebre.lista (
  id           bigint generated always as identity primary key,
  criado_em    timestamptz not null default now(),
  nome         text not null check (char_length(nome) between 2 and 80),
  whatsapp     text not null unique check (whatsapp ~ '^[1-9][0-9]{9,10}$'),
  estado       text not null check (estado ~ '^[A-Z]{2}$'),
  cidade       text not null check (char_length(cidade) between 2 and 60),
  aceite_em    timestamptz not null default now(),
  aceite_texto text not null,
  origem       text
);
alter table lebre.lista enable row level security;

-- freio contra robô: guarda só um embaralhado do endereço de internet, por no máximo um dia
create table if not exists lebre.freio (
  quem text not null,
  quando timestamptz not null default now()
);
create index if not exists freio_quem on lebre.freio (quem, quando);
alter table lebre.freio enable row level security;

create table if not exists lebre.segredo (sal text not null);
alter table lebre.segredo enable row level security;
insert into lebre.segredo (sal)
  select gen_random_uuid()::text || gen_random_uuid()::text
  where not exists (select 1 from lebre.segredo);

-- municípios oficiais (IBGE), carregados por banco/carregar_municipios.py: barra cidade inventada
create table if not exists lebre.municipios (
  uf    text not null,
  nome  text not null,
  chave text not null,
  primary key (uf, chave)
);
alter table lebre.municipios enable row level security;

-- "francisco beltrao" e "Francisco Beltrão" são a mesma cidade (igual ao simples() da página)
create or replace function lebre.simples(t text) returns text
language sql immutable set search_path = '' as $$
  select btrim(regexp_replace(regexp_replace(translate(lower(t),
    'áàâãäéèêëíìîïóòôõöúùûüçñ', 'aaaaaeeeeiiiiooooouuuucn'), '[''’-]', ' ', 'g'), '\s+', ' ', 'g'));
$$;
revoke all on function lebre.simples(text) from public, anon, authenticated;

revoke all on all tables in schema lebre from public, anon, authenticated;

-- o Supabase vem de fábrica dando acesso público a toda tabela nova do esquema "public";
-- aqui isso é desligado, para nada que se crie no futuro nascer aberto sem querer
alter default privileges for role postgres in schema public revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on sequences from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on functions from anon, authenticated;
alter default privileges for role postgres revoke execute on functions from public;

create or replace function public.entrar_na_lista(
  nome text, whatsapp text, estado text, cidade text, aceite boolean, origem text default null, site text default null
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_nome   text := btrim(regexp_replace(coalesce(nome, ''), '\s+', ' ', 'g'));
  v_fone   text := regexp_replace(coalesce(whatsapp, ''), '\D', '', 'g');
  v_uf     text := upper(btrim(coalesce(estado, '')));
  v_cidade text := btrim(regexp_replace(coalesce(cidade, ''), '\s+', ' ', 'g'));
  v_cab    json := nullif(current_setting('request.headers', true), '')::json;
  v_quem   text;
begin
  -- "site" é um campo escondido na página: gente não vê, robô preenche
  if coalesce(site, '') <> '' then return jsonb_build_object('ok', true); end if;

  if aceite is not true then return jsonb_build_object('ok', false, 'motivo', 'aceite'); end if;
  -- nome só com letras (barra link, código e propaganda); telefone com DDD que existe
  if v_nome !~ '^[[:alpha:]][[:alpha:] .''’-]{1,79}$'
     or v_nome ~ '\.[^ ]'  -- "Ana S. Lima" passa, "golpe.com" não
     or v_fone !~ '^(1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])(9[0-9]{8}|[2-5][0-9]{7})$' then
    return jsonb_build_object('ok', false, 'motivo', 'dados');
  end if;
  -- a cidade precisa existir naquele estado, e fica gravada com a grafia oficial
  select m.nome into v_cidade from lebre.municipios m where m.uf = v_uf and m.chave = lebre.simples(left(v_cidade, 80));
  if v_cidade is null then return jsonb_build_object('ok', false, 'motivo', 'dados'); end if;

  select md5(s.sal || coalesce(v_cab->>'cf-connecting-ip', v_cab->>'x-forwarded-for', 'sem')) into v_quem from lebre.segredo s limit 1;
  delete from lebre.freio where quando < now() - interval '1 day';
  if (select count(*) from lebre.freio f where f.quem = v_quem and f.quando > now() - interval '1 hour') >= 300
     or (select count(*) from lebre.freio f where f.quando > now() - interval '1 hour') >= 2000 then
    return jsonb_build_object('ok', false, 'motivo', 'calma');
  end if;
  insert into lebre.freio (quem) values (v_quem);

  insert into lebre.lista (nome, whatsapp, estado, cidade, aceite_texto, origem)
  values (v_nome, v_fone, v_uf, v_cidade,
          'Aceito receber avisos da Lebre no País do Chá pelo WhatsApp. Posso sair quando quiser.',
          left(origem, 80))
  on conflict on constraint lista_whatsapp_key do nothing;  -- quem já está não é revelado a quem pergunta
  return jsonb_build_object('ok', true);
end $$;

-- cópia de segurança: só com a chave secreta
create or replace function public.lebre_copia() returns jsonb
language sql security definer set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(l) order by l.id), '[]'::jsonb) from lebre.lista l;
$$;

revoke all on function public.entrar_na_lista(text, text, text, text, boolean, text, text) from public, anon, authenticated;
grant execute on function public.entrar_na_lista(text, text, text, text, boolean, text, text) to anon;
revoke all on function public.lebre_copia() from public, anon, authenticated;
grant execute on function public.lebre_copia() to service_role;
notify pgrst, 'reload schema';
