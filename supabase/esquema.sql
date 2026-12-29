-- Banco do login da professora (projeto Supabase do jogo).
-- Para liberar um e-mail (sempre em minúsculas; não grave e-mails reais neste repositório):
--   insert into public.professoras (email) values ('email@exemplo.com');
-- A função de primeiro acesso fica em functions/criar-conta (publicar sem verificação de JWT).

create table public.professoras (email text primary key);
alter table public.professoras enable row level security;
revoke all on public.professoras from anon, authenticated;

create table public.perguntas (
  dona uuid primary key references auth.users on delete cascade,
  perguntas jsonb not null default '[]',
  atualizado_em timestamptz not null default now()
);
alter table public.perguntas enable row level security;
revoke all on public.perguntas from anon, authenticated;

create function public.eh_professora() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from auth.users u join public.professoras p on p.email = lower(u.email)
                 where u.id = auth.uid() and u.email_confirmed_at is not null)
$$;

create function public.minhas_perguntas() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.eh_professora() then raise exception 'sem permissao'; end if;
  return coalesce((select perguntas from public.perguntas where dona = auth.uid()), '[]'::jsonb);
end $$;

create function public.guardar_perguntas(lista jsonb) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.eh_professora() then raise exception 'sem permissao'; end if;
  if jsonb_typeof(lista) <> 'array' or jsonb_array_length(lista) > 400 or octet_length(lista::text) > 200000 then
    raise exception 'lista invalida';
  end if;
  insert into public.perguntas (dona, perguntas) values (auth.uid(), lista)
  on conflict (dona) do update set perguntas = excluded.perguntas, atualizado_em = now();
end $$;

revoke execute on function public.eh_professora(), public.minhas_perguntas(), public.guardar_perguntas(jsonb) from public, anon;
grant execute on function public.eh_professora(), public.minhas_perguntas(), public.guardar_perguntas(jsonb) to authenticated;

-- usado só pela função criar-conta
create function public.conta_da_professora(endereco text) returns table (id uuid, ja_entrou boolean)
language sql stable security definer set search_path = '' as $$
  select u.id, u.last_sign_in_at is not null from public.professoras p
  left join auth.users u on lower(u.email) = p.email
  where p.email = lower(endereco)
$$;
revoke execute on function public.conta_da_professora(text) from public, anon, authenticated;
grant execute on function public.conta_da_professora(text) to service_role;
