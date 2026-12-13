-- Patch v5 (run once; safe to re-run): shipping status, order tracking rules, automatic stock

alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders add constraint orders_status_check
  check (status in ('new','preparing','shipping','delivered','cancelled'));

-- ---------- helpers ----------
create or replace function public._phone_key(p text) returns text
language sql immutable as $$
  select right(regexp_replace(
    translate(translate(coalesce(p,''),
      U&'\0660\0661\0662\0663\0664\0665\0666\0667\0668\0669', '0123456789'),
      U&'\06F0\06F1\06F2\06F3\06F4\06F5\06F6\06F7\06F8\06F9', '0123456789'),
    '\D', '', 'g'), 9)
$$;

create or replace function public._order_json(p_id bigint) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'id', o.id, 'status', o.status, 'created_at', o.created_at, 'city', o.city,
    'payment', o.payment, 'delivery_fee', o.delivery_fee,
    'discount_pct', o.discount_pct, 'subtotal', o.subtotal, 'total', o.total,
    'items', coalesce((select jsonb_agg(jsonb_build_object(
        'name', i.product_name, 'qty', i.qty, 'price', i.unit_price) order by i.id)
      from order_items i where i.order_id = o.id), '[]'::jsonb))
  from orders o where o.id = p_id
$$;

-- ---------- stock: take / give back ----------
create or replace function public._stock_take(p_order bigint) returns void
language plpgsql security definer set search_path = public as $$
declare r record; s integer;
begin
  for r in select product_name, sum(qty)::int as q
           from order_items where order_id = p_order group by product_name loop
    select stock into s from products where name = r.product_name for update;
    if found and s is not null then
      if s < r.q then
        raise exception 'out of stock: %', r.product_name;
      end if;
      update products set stock = stock - r.q where name = r.product_name;
    end if;
  end loop;
end $$;

create or replace function public._stock_restore(p_order bigint) returns void
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  for r in select product_name, sum(qty)::int as q
           from order_items where order_id = p_order group by product_name loop
    update products set stock = stock + r.q
      where name = r.product_name and stock is not null;
  end loop;
end $$;

revoke all on function public._order_json(bigint) from public;
revoke all on function public._stock_take(bigint) from public;
revoke all on function public._stock_restore(bigint) from public;

-- ---------- trigger: cancel gives stock back, un-cancel takes it again, delete gives it back ----------
create or replace function public._orders_stock_trg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'DELETE' then
    if old.status <> 'cancelled' then perform _stock_restore(old.id); end if;
    return old;
  end if;
  if new.status = 'cancelled' and old.status <> 'cancelled' then
    perform _stock_restore(new.id);
  elsif old.status = 'cancelled' and new.status <> 'cancelled' then
    perform _stock_take(new.id);
  end if;
  return new;
end $$;

drop trigger if exists orders_stock_upd on public.orders;
create trigger orders_stock_upd after update of status on public.orders
  for each row execute function public._orders_stock_trg();
drop trigger if exists orders_stock_del on public.orders;
create trigger orders_stock_del before delete on public.orders
  for each row execute function public._orders_stock_trg();

-- ---------- place order (now takes stock) ----------
create or replace function public.place_order(
  p_name text, p_phone text, p_city text, p_payment text,
  p_delivery numeric, p_discount_pct numeric, p_items jsonb, p_notes text default null
) returns bigint
language plpgsql security definer set search_path = public as $$
declare
  v_order_id bigint; v_subtotal numeric := 0; v_total numeric; v_price numeric; it jsonb;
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
      v_order_id, left(it->>'name', 200), (it->>'qty')::int,
      coalesce((select price from products where name = it->>'name' and active),
               (it->>'price')::numeric),
      coalesce((select cost from products where name = it->>'name'), 0));
  end loop;

  perform _stock_take(v_order_id);
  return v_order_id;
end $$;

-- ---------- customer: track / cancel / edit ----------
create or replace function public.track_order(p_id bigint, p_phone text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare o orders;
begin
  select * into o from orders where id = p_id;
  if not found or _phone_key(p_phone) = '' or _phone_key(o.phone) <> _phone_key(p_phone) then
    return null;
  end if;
  return _order_json(p_id);
end $$;

-- cancel: allowed while new, preparing or shipping
create or replace function public.cancel_my_order(p_id bigint, p_phone text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare o orders;
begin
  select * into o from orders where id = p_id for update;
  if not found or _phone_key(p_phone) = '' or _phone_key(o.phone) <> _phone_key(p_phone) then
    raise exception 'not found';
  end if;
  if o.status not in ('new','preparing','shipping') then raise exception 'locked'; end if;
  update orders set status = 'cancelled' where id = p_id;
  return _order_json(p_id);
end $$;

-- edit: allowed while new or preparing (not shipping)
create or replace function public.update_my_order(p_id bigint, p_phone text, p_items jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  o orders; it jsonb; v_new jsonb := '[]'::jsonb;
  v_name text; v_qty int; v_price numeric; v_cost numeric;
  v_pieces int := 0; v_sub numeric := 0; v_pct numeric; v_total numeric;
begin
  select * into o from orders where id = p_id for update;
  if not found or _phone_key(p_phone) = '' or _phone_key(o.phone) <> _phone_key(p_phone) then
    raise exception 'not found';
  end if;
  if o.status not in ('new','preparing') then raise exception 'locked'; end if;
  if jsonb_typeof(p_items) <> 'array' then raise exception 'bad items'; end if;

  for it in select * from jsonb_array_elements(p_items) loop
    v_name := it->>'name';
    v_qty := least(coalesce((it->>'qty')::int, 0), 50);
    continue when v_qty <= 0;
    select unit_price, unit_cost into v_price, v_cost
      from order_items where order_id = p_id and product_name = v_name limit 1;
    if not found then
      select price, cost into v_price, v_cost from products where name = v_name and active;
      if not found then raise exception 'unknown product'; end if;
    end if;
    v_new := v_new || jsonb_build_array(jsonb_build_object(
      'name', v_name, 'qty', v_qty, 'price', v_price, 'cost', v_cost));
    v_pieces := v_pieces + v_qty;
    v_sub := v_sub + v_price * v_qty;
  end loop;

  if v_pieces = 0 then raise exception 'empty order'; end if;
  v_pct := case when v_pieces >= 3 then 4 when v_pieces = 2 then 2 else 0 end;
  v_total := round(v_sub * (100 - v_pct) / 100) + o.delivery_fee;

  perform _stock_restore(p_id);
  delete from order_items where order_id = p_id;
  insert into order_items (order_id, product_name, qty, unit_price, unit_cost)
  select p_id, x->>'name', (x->>'qty')::int, (x->>'price')::numeric, (x->>'cost')::numeric
  from jsonb_array_elements(v_new) x;
  perform _stock_take(p_id);

  update orders set subtotal = v_sub, discount_pct = v_pct, total = v_total where id = p_id;
  return _order_json(p_id);
end $$;

-- ---------- permissions ----------
revoke all on function public.place_order(text,text,text,text,numeric,numeric,jsonb,text) from public;
revoke all on function public.track_order(bigint,text) from public;
revoke all on function public.cancel_my_order(bigint,text) from public;
revoke all on function public.update_my_order(bigint,text,jsonb) from public;
grant execute on function public.place_order(text,text,text,text,numeric,numeric,jsonb,text) to anon, authenticated;
grant execute on function public.track_order(bigint,text) to anon, authenticated;
grant execute on function public.cancel_my_order(bigint,text) to anon, authenticated;
grant execute on function public.update_my_order(bigint,text,jsonb) to anon, authenticated;
