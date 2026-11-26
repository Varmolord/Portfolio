-- Spusť jednou v Supabase: SQL Editor → New query → vlož → Run.
-- Run once in Supabase: SQL Editor → New query → paste → Run.

-- 1) Zprávy z kontaktního formuláře ---------------------------------------
create table if not exists public.contact_messages (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 100),
  email       text not null check (char_length(email) between 3 and 200
                                   and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  message     text not null check (char_length(message) between 10 and 5000),
  lang        text not null default 'cs' check (lang in ('cs', 'en'))
);

alter table public.contact_messages enable row level security;

-- Návštěvník smí zprávu jen vložit. Číst je můžeš jen ty (v Table Editoru).
-- Visitors may only insert. Only you can read them (Table Editor).
drop policy if exists "anyone can send a message" on public.contact_messages;
create policy "anyone can send a message"
  on public.contact_messages for insert
  to anon
  with check (true);

-- 2) Počítadlo návštěv -----------------------------------------------------
create table if not exists public.page_views (
  slug   text primary key,
  count  bigint not null default 0
);

alter table public.page_views enable row level security;
-- Žádné policy = anon nemůže tabulku přímo číst ani měnit.
-- No policies = anon can't read or write the table directly.

-- Jediný povolený přístup: atomicky přičti 1 a vrať nový stav.
create or replace function public.increment_page_view(page_slug text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count bigint;
begin
  if page_slug !~ '^[a-z0-9/_-]{1,64}$' then
    raise exception 'invalid slug';
  end if;

  insert into public.page_views (slug, count)
  values (page_slug, 1)
  on conflict (slug) do update set count = page_views.count + 1
  returning count into new_count;

  return new_count;
end;
$$;

revoke all on function public.increment_page_view(text) from public;
grant execute on function public.increment_page_view(text) to anon;
