-- B Focus X · esquema de Supabase
-- Pegalo completo en: Supabase → SQL Editor → New query → Run

create table if not exists public.kv (
  key        text primary key,              -- users, bookings, wods, notifs, ...
  value      jsonb       not null,          -- contenido de cada colección
  rev        bigint      not null default 1,-- versión (evita pisar cambios de otros)
  updated_at timestamptz not null default now()
);

create or replace function public.kv_touch() returns trigger
language plpgsql as $$ begin new.updated_at := now(); return new; end $$;

drop trigger if exists kv_touch on public.kv;
create trigger kv_touch before update on public.kv
for each row execute function public.kv_touch();

alter table public.kv enable row level security;

grant select, insert, update on public.kv to anon, authenticated;

drop policy if exists "kv_select" on public.kv;
drop policy if exists "kv_insert" on public.kv;
drop policy if exists "kv_update" on public.kv;
create policy "kv_select" on public.kv for select to anon, authenticated using (true);
create policy "kv_insert" on public.kv for insert to anon, authenticated with check (true);
create policy "kv_update" on public.kv for update to anon, authenticated using (true) with check (true);
-- No hay política de DELETE: nadie puede borrar filas desde la app.

-- Opcional: actualizaciones en vivo (no requerido, la app consulta cada 12 s)
-- alter publication supabase_realtime add table public.kv;
