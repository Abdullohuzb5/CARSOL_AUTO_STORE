alter table public.profiles
  add column if not exists member_rank text not null default 'standard';

alter table public.profiles
  drop constraint if exists profiles_member_rank_check;

alter table public.profiles
  add constraint profiles_member_rank_check
  check (member_rank in ('standard', 'premium', 'vip'));

create index if not exists profiles_member_rank_idx
  on public.profiles (member_rank);
