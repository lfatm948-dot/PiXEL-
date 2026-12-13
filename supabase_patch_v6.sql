-- Patch v6: lookup by order number, phone, or both
-- (needs patch v5 to be run first)

create or replace function public.find_orders(p_id bigint default null, p_phone text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  k text := _phone_key(p_phone);
  res jsonb := '[]'::jsonb;
  r record;
begin
  if p_id is null and length(k) < 8 then return res; end if;
  if p_id is not null and k <> '' and length(k) < 8 then k := ''; end if;

  for r in
    select id from orders
    where (p_id is null or id = p_id)
      and (k = '' or _phone_key(phone) = k)
    order by id desc
    limit 20
  loop
    res := res || jsonb_build_array(
      _order_json(r.id) || jsonb_build_object('full', (p_id is not null and k <> '')));
  end loop;
  return res;
end $$;

revoke all on function public.find_orders(bigint,text) from public;
grant execute on function public.find_orders(bigint,text) to anon, authenticated;
