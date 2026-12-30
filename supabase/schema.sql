-- Run once in Supabase: SQL Editor > New query > paste > Run.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  account_type text not null default 'Current',
  currency text not null default 'USD',
  created_at timestamptz not null default now()
);

-- Pretend balances and activity for testing. A user can edit their own row,
-- so NEVER use this table for real money.
create table public.demo_accounts (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.demo_accounts enable row level security;

grant select, update on public.profiles to authenticated;
grant select, insert, update on public.demo_accounts to authenticated;

create policy "read own profile" on public.profiles for select to authenticated
  using ((select auth.uid()) = id);
create policy "update own profile" on public.profiles for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "read own demo" on public.demo_accounts for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "create own demo" on public.demo_accounts for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "update own demo" on public.demo_accounts for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Make a profile automatically for every new sign-up
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, account_type, currency)
  values (new.id,
          coalesce(new.raw_user_meta_data ->> 'full_name', ''),
          coalesce(new.raw_user_meta_data ->> 'account_type', 'Current'),
          coalesce(new.raw_user_meta_data ->> 'currency', 'USD'));
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
