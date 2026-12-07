-- =========================================
-- Criar uma loja (quem cria vira gerente)
-- =========================================
create function public.criar_loja(nome_loja text, nome_gerente text)
returns public.lojas
language plpgsql
security definer
set search_path = ''
as $$
declare
  nova_loja public.lojas;
begin
  if auth.uid() is null then
    raise exception 'É preciso estar logado para criar uma loja';
  end if;

  insert into public.lojas (nome)
  values (nome_loja)
  returning * into nova_loja;

  insert into public.membros (loja_id, usuario_id, nome, papel)
  values (nova_loja.id, auth.uid(), nome_gerente, 'gerente');

  return nova_loja;
end;
$$;

-- =========================================
-- Entrar numa loja pelo código de convite
-- =========================================
create function public.entrar_na_loja(codigo text, nome_funcionario text)
returns public.lojas
language plpgsql
security definer
set search_path = ''
as $$
declare
  loja_encontrada public.lojas;
begin
  if auth.uid() is null then
    raise exception 'É preciso estar logado para entrar numa loja';
  end if;

  select * into loja_encontrada
  from public.lojas
  where codigo_convite = upper(trim(codigo));

  if not found then
    raise exception 'Código de convite inválido';
  end if;

  insert into public.membros (loja_id,