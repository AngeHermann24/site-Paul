-- =====================================================================
-- PAUL — 0007 Contenus administrables supplémentaires
--   * disciplines        : parcours boxe / kickboxing / karaté (page Champion)
--   * broadcasts         : passages TV / radio (page Médias « À l'antenne »)
--   * site_texts         : surcharges de textes i18n (toutes les pages)
-- =====================================================================

-- 1. Disciplines ---------------------------------------------------------------
create table public.disciplines (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  sort_order   integer not null default 0,
  name_fr      text not null check (char_length(name_fr) between 1 and 120),
  name_en      text not null check (char_length(name_en) between 1 and 120),
  is_current   boolean not null default false,
  history_fr   text,
  history_en   text,
  belt_fr      text check (char_length(belt_fr) <= 160),
  belt_en      text check (char_length(belt_en) <= 160),
  results_fr   text,
  results_en   text,
  -- Listes structurées : [{label:{fr,en}, detail:{fr,en}|null}] et
  -- [{label:{fr,en}, value, hint:{fr,en}|null}] — voir src/config/disciplines.ts.
  titles       jsonb not null default '[]'::jsonb,
  stats        jsonb not null default '[]'::jsonb,
  status       text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  is_demo      boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  created_by   uuid references auth.users (id) on delete set null default auth.uid(),
  constraint disciplines_bilingual check (
    status <> 'published' or (history_fr is null) = (history_en is null)
  )
);

-- 2. Passages TV / radio ---------------------------------------------------------
create table public.broadcasts (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  sort_order    integer not null default 0,
  kind          text not null check (kind in ('tv', 'radio')),
  show_fr       text not null check (char_length(show_fr) between 1 and 160),
  show_en       text not null check (char_length(show_en) between 1 and 160),
  broadcaster   text check (char_length(broadcaster) <= 160),
  broadcast_on  date,
  url           text check (url is null or url ~* '^https?://'),
  status        text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  is_demo       boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  created_by    uuid references auth.users (id) on delete set null default auth.uid()
);

-- 3. Surcharges de textes ---------------------------------------------------------
-- Une ligne = une clé i18n (`nav.contact`, `pages.contact.title`…) ; publier une
-- ligne remplace le texte par défaut dans la langue renseignée (vide = inchangé).
create table public.site_texts (
  id         uuid primary key default gen_random_uuid(),
  key        text not null unique check (key ~ '^[a-zA-Z0-9_.+-]{1,200}$'),
  value_fr   text,
  value_en   text,
  status     text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  updated_at timestamptz not null default now()
);

-- 4. Privilèges -------------------------------------------------------------------
grant select on public.disciplines, public.broadcasts, public.site_texts to anon, authenticated;
grant insert, update, delete on public.disciplines, public.broadcasts, public.site_texts to authenticated;

-- 5. RLS ---------------------------------------------------------------------------
alter table public.disciplines  enable row level security;
alter table public.broadcasts   enable row level security;
alter table public.site_texts   enable row level security;

do $$
declare
  t text;
begin
  foreach t in array array['disciplines', 'broadcasts', 'site_texts'] loop
    execute format(
      'create policy %I on public.%I for select to anon, authenticated using (status = %L or (select public.is_admin()))',
      t || ': read published (admin: all)', t, 'published');
    execute format(
      'create policy %I on public.%I for insert to authenticated with check ((select public.is_admin()))',
      t || ': admin insert', t);
    execute format(
      'create policy %I on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))',
      t || ': admin update', t);
    execute format(
      'create policy %I on public.%I for delete to authenticated using ((select public.is_admin()))',
      t || ': admin delete', t);
  end loop;
end;
$$;

-- 6. Triggers updated_at ------------------------------------------------------------
do $$
declare
  t text;
begin
  foreach t in array array['disciplines', 'broadcasts', 'site_texts'] loop
    execute format(
      'create trigger %I before update on public.%I for each row execute function public.set_updated_at()',
      t || '_set_updated_at', t
    );
  end loop;
end;
$$;
