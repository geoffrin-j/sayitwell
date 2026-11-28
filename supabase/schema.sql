-- Say It Well: database for optional accounts (progress sync, XP, weekly leaderboard).
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste all of this → Run. Safe to run again.
--
-- Every table has row-level security: a signed-in learner can read and write only their own rows. Nobody can read
-- other learners' rows; the leaderboard is served by one function that returns nicknames and weekly XP only.

-- Profiles: nickname, age, parent consent (under 18), leaderboard choice.
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  nickname text not null check (char_length(nickname) between 3 and 20 and nickname ~ '^[A-Za-z0-9 _.-]+$'),
  is_adult boolean not null,
  parent_consent boolean not null default false,
  parent_name text,
  parent_email text,
  consent_at timestamptz,
  on_leaderboard boolean not null default false,
  created_at timestamptz not null default now(),
  -- Under 18: a parent or guardian must have agreed, and they never appear on the public leaderboard.
  constraint minors_need_consent check (is_adult or (parent_consent and parent_email is not null and parent_name is not null)),
  constraint minors_off_leaderboard check (is_adult or not on_leaderboard)
);
create unique index if not exists profiles_nickname_unique on public.profiles (lower(nickname));

-- Progress: the learner's whole progress, as the app stores it, synced between devices.
create table if not exists public.progress (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- XP per day, for the weekly leaderboard (a day's XP is capped to stop silly numbers).
create table if not exists public.xp_days (
  user_id uuid not null references auth.users on delete cascade,
  day date not null,
  xp integer not null check (xp between 0 and 1500),
  primary key (user_id, day)
);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.xp_days enable row level security;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "own xp" on public.xp_days;
create policy "own xp" on public.xp_days for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Weekly leaderboard (weeks start on Monday, India time): nicknames and XP of adults who chose to appear. Top 50.
create or replace function public.weekly_leaderboard()
returns table (rank bigint, nickname text, xp bigint, is_me boolean)
language sql stable security definer set search_path = public as $$
  with week as (select date_trunc('week', now() at time zone 'Asia/Kolkata')::date as start),
  totals as (
    select p.id, p.nickname, sum(x.xp)::bigint as xp
    from public.profiles p
    join public.xp_days x on x.user_id = p.id
    cross join week
    where p.on_leaderboard and p.is_adult and x.day >= week.start
    group by p.id, p.nickname
  )
  select rank() over (order by t.xp desc), t.nickname, t.xp, t.id = auth.uid()
  from totals t where t.xp > 0
  order by t.xp desc
  limit 50;
$$;
revoke all on function public.weekly_leaderboard() from public;
grant execute on function public.weekly_leaderboard() to anon, authenticated;

-- "Delete my account": removes the login; profile, progress and XP go with it (on delete cascade).
create or replace function public.delete_my_account()
returns void
language sql security definer set search_path = public as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- Public site settings (never secrets): values the owner can change in the Supabase dashboard (Table Editor →
-- site_settings) without a redeploy. Anyone may read them; only the dashboard writes. First use (2026-11-18):
-- support_button_id, the Razorpay Payment Button id ("pl_…") shown on the Support page (components/Support.tsx).
create table if not exists public.site_settings (
  key text primary key,
  value text not null default ''
);
alter table public.site_settings enable row level security;
drop policy if exists "anyone reads site settings" on public.site_settings;
create policy "anyone reads site settings" on public.site_settings for select to anon, authenticated using (true);
grant select on public.site_settings to anon, authenticated;
insert into public.site_settings (key, value) values ('support_button_id', '') on conflict (key) do nothing;
