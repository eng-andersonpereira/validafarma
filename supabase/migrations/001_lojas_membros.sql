-- =========================================
-- Tabela: lojas
-- =========================================
create table public.lojas (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  codigo_convite text not null unique
    default upper(substr(md5(random()::text), 1, 6)),
  criado_em timestamptz not null default now()
);

-- =========================================
-- Tabela: membros (liga um usuário a uma loja)
-- =========================================
create table public.membros (
  id uuid primary key default gen_random_uuid(),
  loja_id uuid not null references public.lojas(id) on delete cascade,
  usuario_id uuid not null references auth.users(id) on delete cascade,
  nome text not null,
  papel text not null default 'funcionario'
    check (papel in ('gerente', 'funcionario')),
  criado_em timestamptz not null default now(),
  unique (loja_id, usuario_id)
);

-- =========================================
-- Segurança: liga o RLS nas duas tabelas
-- =========================================
alter table public.lojas enable row level security;
alter table public.membros enable row level security;

-- =========================================
-- Função auxiliar: em quais lojas o usuário logado está?
-- =========================================
create function public.minhas_lojas()
returns setof uuid
language sql
security definer
set search_path = ''
stable
as $$
  select loja_id from public.membros where usuario_id = auth.uid();
$$;

-- =========================================
-- Regras de leitura (policies)
-- =========================================
create policy "Membro vê as próprias lojas"
  on public.lojas for select
  to authenticated
  using (id in (select public.minhas_lojas()));

create policy "Membro vê os colegas da mesma loja"
  on public.membros for select
  to authenticated
  using (loja_id in (select public.minhas_lojas()));