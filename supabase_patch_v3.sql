-- Patch v3: adds notes to orders, and uses DB prices when the product exists

alter table public.orders add column if not exists notes text;

drop function if exists public.place_order(text,text,text,text,numeric,numeric,jsonb);
drop function if exists public.place_order(text,text,text,text,numeric,numeric,jsonb,text);

create or replace function public.place_order(
  p_name text,
  p_phone text,
  p_city text,
  p_payment text,
  p_delivery numeric,
  p_discount_pct numeric,
  p_items jsonb,
  p_notes text default null
) returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id bigint;
  v_subtotal numeric := 0;
  v_total numeric;
  v_price numeric;
  it jsonb;
begin
  if coalesce(trim(p_name),'') = '' or coalesce(trim(p_phone),'') = ''
     or coalesce(trim(p_city),'') = '' then
    raise exception 'missing data';
  end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'empty cart';
  end if;

  for it in select * from jsonb_array_elements(p_items) loop
    v_price := coalesce(
      (select price from products where name = it->>'name' and active),
      (it->>'price')::numeric);
    v_subtotal := v_subtotal + v_price * (it->>'qty')::int;
  end loop;

  v_total := round(v_subtotal * (100 - coalesce(p_discount_pct,0)) / 100)
             + coalesce(p_delivery,0);

  insert into orders (customer_name, phone, city, payment,
                      delivery_fee, discount_pct, subtotal, total, notes)
  values (left(p_name,100), left(p_phone,30), left(p_city,100), left(p_payment,50),
          coalesce(p_delivery,0), coalesce(p_discount_pct,0), v_subtotal, v_total,
          left(p_notes,1000))
  returning id into v_order_id;

  for it in select * from jsonb_array_elements(p_items) loop
    insert into order_items (order_id, product_name, qty, unit_price, unit_cost)
    values (
      v_order_id,
      left(it->>'name', 200),
      (it->>'qty')::int,
      coalesce((select price from products where name = it->>'name' and active),
               (it->>'price')::numeric),
      coalesce((select cost from products where name = it->>'name'), 0)
    );
  end loop;

  return v_order_id;
end;
$$;

revoke all on function public.place_order(text,text,text,text,numeric,numeric,jsonb,text) from public;
grant execute on function public.place_order(text,text,text,text,numeric,numeric,jsonb,text) to anon, authenticated;
