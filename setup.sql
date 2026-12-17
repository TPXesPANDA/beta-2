-- Point Table Pro: Supabase setup. Run once in Supabase > SQL Editor > New query.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  name text,
  is_admin boolean not null default false,
  blocked boolean not null default false,
  logout_at bigint not null default 0,
  want text,
  seen bigint not null default 0,
  joined bigint not null default (extract(epoch from now())*1000)::bigint,
  sessions int not null default 0,
  posters int not null default 0,
  mins numeric not null default 0,
  tournaments int not null default 0,
  teams int not null default 0
);

create table public.tournaments (
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  state text not null,
  updated_at bigint not null default 0,
  primary key (user_id, name)
);

create table public.published (
  id text primary key,
  name text not null,
  state text not null,
  teams int not null default 0,
  by_name text,
  updated_at bigint not null default 0
);

create table public.site_config (
  id int primary key default 1 check (id = 1),
  org text,
  accent text
);
insert into public.site_config (id) values (1) on conflict do nothing;

alter table public.profiles    enable row level security;
alter table public.tournaments enable row level security;
alter table public.published   enable row level security;
alter table public.site_config enable row level security;

-- helper functions (security definer so policies can check the caller's role)
create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable as
$$ select coalesce((select is_admin from public.profiles where id = auth.uid()), false) $$;

create or replace function public.is_blocked() returns boolean
language sql security definer set search_path = public stable as
$$ select coalesce((select blocked from public.profiles where id = auth.uid()), false) $$;

-- profiles: you see your own row, admins see everyone
create policy "profiles read"   on public.profiles for select
  using (id = auth.uid() or public.is_admin());
create policy "profiles insert" on public.profiles for insert
  with check (id = auth.uid() and is_admin = false and blocked = false);
create policy "profiles update" on public.profiles for update
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- non-admins can never change is_admin / blocked / logout_at, even from the browser console
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    new.is_admin  := old.is_admin;
    new.blocked   := old.blocked;
    new.logout_at := old.logout_at;
  end if;
  return new;
end $$;
create trigger protect_profile before update on public.profiles
  for each row execute function public.protect_profile();

-- auto-create a profile when someone signs up
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, name)
  values (new.id, new.email,
    coalesce(new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)))
  on conflict (id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- tournaments: private to the owner; kicked users cannot write
create policy "tournaments own" on public.tournaments for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and not public.is_blocked());

-- published standings + branding: everyone reads, only admins write
create policy "published read"  on public.published for select using (true);
create policy "published admin" on public.published for all
  using (public.is_admin()) with check (public.is_admin());
create policy "site read"  on public.site_config for select using (true);
create policy "site admin" on public.site_config for all
  using (public.is_admin()) with check (public.is_admin());

-- realtime updates
alter publication supabase_realtime add table public.profiles, public.published, public.site_config;

-- AFTER you sign up on your site, make yourself the first admin (put your email):
-- update public.profiles set is_admin = true where email = 'you@example.com';
