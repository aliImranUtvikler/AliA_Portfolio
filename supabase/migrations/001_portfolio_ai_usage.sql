create table if not exists public.portfolio_ai_usage (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  day_bucket date not null default (now() at time zone 'utc')::date,
  created_at timestamptz not null default now()
);

create index if not exists idx_portfolio_ai_usage_ip_created
  on public.portfolio_ai_usage (ip_hash, created_at desc);

create index if not exists idx_portfolio_ai_usage_day
  on public.portfolio_ai_usage (day_bucket);

alter table public.portfolio_ai_usage enable row level security;

revoke all on table public.portfolio_ai_usage from anon, authenticated;
