-- Chop Runz waitlist.
-- Row Level Security is on with no policies, so nobody can read or write
-- these tables from the browser. Only the server (service_role) can.

create table public.waitlist (
  id            uuid primary key default gen_random_uuid(),
  role          text not null check (role in ('customer', 'vendor', 'rider')),
  first_name    text not null check (char_length(first_name) between 1 and 60),
  email         text not null unique check (email = lower(email) and char_length(email) <= 254),
  phone         text check (phone ~ '^\+234[789][01][0-9]{8}$'),
  area          text not null check (char_length(area) between 1 and 80),
  business_name text check (char_length(business_name) between 1 and 120),
  vehicle       text check (vehicle in ('bicycle', 'motorcycle', 'car')),
  consent       boolean not null check (consent),
  consent_at    timestamptz not null,
  source        text check (char_length(source) <= 100),
  created_at    timestamptz not null default now(),

  constraint waitlist_vendor_has_business check ((role = 'vendor') = (business_name is not null)),
  constraint waitlist_rider_has_vehicle   check ((role = 'rider') = (vehicle is not null))
);

create index waitlist_created_at_idx on public.waitlist (created_at desc);

alter table public.waitlist enable row level security;
revoke all on public.waitlist from anon, authenticated;
grant select, insert, update, delete on public.waitlist to service_role;

-- Rate limiting. Stores a keyed hash of the IP address, never the address.
create table public.waitlist_rate_limits (
  ip_hash      text not null,
  window_start timestamptz not null,
  hits         integer not null default 1,
  primary key (ip_hash, window_start)
);

create index waitlist_rate_limits_window_idx on public.waitlist_rate_limits (window_start);

alter table public.waitlist_rate_limits enable row level security;
revoke all on public.waitlist_rate_limits from anon, authenticated;
grant select, insert, update, delete on public.waitlist_rate_limits to service_role;

-- Counts one attempt and returns true while the caller is within the limit.
create function public.waitlist_rate_limit_ok(
  p_ip_hash text,
  p_max integer,
  p_window_seconds integer
) returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_window timestamptz := to_timestamp(
    floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds
  );
  v_hits integer;
begin
  delete from public.waitlist_rate_limits where window_start < now() - interval '1 day';

  insert into public.waitlist_rate_limits as r (ip_hash, window_start)
  values (p_ip_hash, v_window)
  on conflict (ip_hash, window_start) do update set hits = r.hits + 1
  returning r.hits into v_hits;

  return v_hits <= p_max;
end;
$$;

revoke execute on function public.waitlist_rate_limit_ok(text, integer, integer) from public, anon, authenticated;
grant execute on function public.waitlist_rate_limit_ok(text, integer, integer) to service_role;
