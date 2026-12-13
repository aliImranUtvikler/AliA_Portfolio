create or replace function public.consume_portfolio_ai_quota(
  p_ip_hash text,
  p_day_bucket date,
  p_burst_window_seconds integer,
  p_burst_limit integer,
  p_daily_ip_limit integer,
  p_daily_global_limit integer,
  p_monthly_global_limit integer
)
returns table (
  allowed boolean,
  reason text,
  burst_count integer,
  daily_ip_count integer,
  daily_global_count integer,
  monthly_global_count integer
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_burst_count integer;
  v_daily_ip_count integer;
  v_daily_global_count integer;
  v_monthly_global_count integer;
  v_month_start date := date_trunc('month', p_day_bucket::timestamp)::date;
  v_burst_cutoff timestamptz := now() - make_interval(secs => p_burst_window_seconds);
begin
  perform pg_advisory_xact_lock(hashtext('portfolio_ai_quota_global'));

  delete from public.portfolio_ai_usage
  where day_bucket < (p_day_bucket - interval '45 days')::date;

  select count(*)::integer into v_burst_count
  from public.portfolio_ai_usage
  where ip_hash = p_ip_hash
    and created_at >= v_burst_cutoff;

  if v_burst_count >= p_burst_limit then
    return query select false, 'burst_limit', v_burst_count, 0, 0, 0;
    return;
  end if;

  select count(*)::integer into v_daily_ip_count
  from public.portfolio_ai_usage
  where ip_hash = p_ip_hash
    and day_bucket = p_day_bucket;

  if v_daily_ip_count >= p_daily_ip_limit then
    return query select false, 'daily_ip_limit', v_burst_count, v_daily_ip_count, 0, 0;
    return;
  end if;

  select count(*)::integer into v_daily_global_count
  from public.portfolio_ai_usage
  where day_bucket = p_day_bucket;

  if v_daily_global_count >= p_daily_global_limit then
    return query select false, 'daily_global_limit', v_burst_count, v_daily_ip_count, v_daily_global_count, 0;
    return;
  end if;

  select count(*)::integer into v_monthly_global_count
  from public.portfolio_ai_usage
  where day_bucket >= v_month_start;

  if v_monthly_global_count >= p_monthly_global_limit then
    return query select false, 'monthly_global_limit', v_burst_count, v_daily_ip_count, v_daily_global_count, v_monthly_global_count;
    return;
  end if;

  insert into public.portfolio_ai_usage (ip_hash, day_bucket)
  values (p_ip_hash, p_day_bucket);

  return query select
    true,
    'ok',
    v_burst_count + 1,
    v_daily_ip_count + 1,
    v_daily_global_count + 1,
    v_monthly_global_count + 1;
end;
$$;

revoke all on function public.consume_portfolio_ai_quota(text, date, integer, integer, integer, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_portfolio_ai_quota(text, date, integer, integer, integer, integer, integer) to service_role;
