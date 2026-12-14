-- Patch v9: product flags (best seller / old price) and new discount tiers
-- 2-3 pieces = 2%, 4+ pieces = 3%

alter table public.products add column if not exists old_price numeric(10,2);
alter table public.products add column if not exists is_best boolean not null default false;

create or replace function public._discount_pct(n integer) returns numeric
language sql immutable as $$
  select (case when n >= 4 then 3 when n >= 2 then 2 else 0 end)::numeric
$$;
