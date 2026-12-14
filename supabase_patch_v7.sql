-- Patch v7 (needs v5 already run): public order codes, delivered date, product fields,
-- discount tiers, image storage. Safe to run more than once.

alter table public.orders   add column if not exists code integer;
alter table public.orders   add column if not exists delivered_at timestamptz;
alter table public.products add column if not exists image_url text;
alter table public.products add column if not exists specs text;
alter table public.products add column if not exists category text;

-- ---------- random order codes (3 digits, grows to 4 if needed) ----------
create or replace function public._new_order_code() returns integer
language plpgsql as $$
declare c integer; i integer := 0;
begin
  loop
    i := i + 1;
    if i <= 40 then c := 100 + floor(random() * 900)::int;
    else c := 1000 + floor(random() * 9000)::int; end if;
    exit when not exists (select 1 from public.orders where code = c);
    if i > 300 then raise exception 'no free code'; end if;
  end loop;
  return c;
end $$;
revoke all on function public._new_order_code() from public;

do $$
declare r record;
begin
  for r in select id from public.orders where code is null order by id loop
    update public.orders set code = public._new_order_code() where id = r.id;
  end loop;
end $$;

create unique index if not exists orders_code_key on public.orders(code);

-- ---------- delivered date (sales are counted when delivered) ----------
update public.orders set delivered_at = created_at
  where status = 'delivered' and delivered_at is null;

create or replace function public._orders_delivered_trg() returns trigger
language plpgsql as $$
begin
  if new.status = 'delivered' and old.status <> 'delivered' then
    new.delivered_at := now();
  elsif new.status <> 'delivered' then
    new.delivered_at := null;
  end if;
  return new;
end $$;

drop trigger if exists orders_delivered_upd on public.orders;
create trigger orders_delivered_upd before update of status on public.orders
  for each row execute function public._orders_delivered_trg();

-- ---------- discount: 2 pcs = 2%, 3-4 pcs = 3%, 5+ pcs = 4% ----------
create or replace function public._discount_pct(n integer) returns numeric
language sql immutable as $$
  select (case when n >= 5 then 4 when n >= 3 then 3 when n = 2 then 2 else 0 end)::numeric
$$;

-- ---------- order json (now with public code) ----------
create or replace function public._order_json(p_id bigint) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'id', o.id, 'code', o.code, 'status', o.status, 'created_at', o.created_at,
    'city', o.city, 'payment', o.payment, 'delivery_fee', o.delivery_fee,
    'discount_pct', o.discount_pct, 'subtotal', o.subtotal, 'total', o.total,
    'items', coalesce((select jsonb_agg(jsonb_build_object(
        'name', i.product_name, 'qty', i.qty, 'price', i.unit_price) order by i.id)
      from order_items i where i.order_id = o.id), '[]'::jsonb))
  from orders o where o.id = p_id
$$;
revoke all on function public._order_json(bigint) from public;

-- ---------- place order: returns the public code ----------
drop function if exists public.place_order(text,text,text,text,numeric,numeric,jsonb,text);

create function public.place_order(
  p_name text, p_phone text, p_city text, p_payment text,
  p_delivery numeric, p_discount_pct numeric, p_items jsonb, p_notes text default null
) returns integer
language plpgsql security definer set search_path = public as $$
declare
  v_order_id bigint; v_code integer; v_subtotal numeric := 0; v_total numeric;
  v_price numeric; v_cost numeric; v_qty integer; v_pieces integer := 0; v_pct numeric;
  v_new jsonb := '[]'::jsonb; it jsonb;
begin
  if coalesce(trim(p_name),'') = '' or coalesce(trim(p_phone),'') = ''
     or coalesce(trim(p_city),'') = '' then
    raise exception 'missing data';
  end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'empty cart';
  end if;

  for it in select * from jsonb_array_elements(p_items) loop
    v_qty := (it->>'qty')::int;
    if v_qty is null or v_qty < 1 or v_qty > 50 then raise exception 'bad qty'; end if;
    select price, cost into v_price, v_cost from products
      where name = it->>'name' and active;
    if not found then raise exception 'unknown product'; end if;
    v_new := v_new || jsonb_build_array(jsonb_build_object(
      'name', it->>'name', 'qty', v_qty, 'price', v_price, 'cost', v_cost));
    v_subtotal := v_subtotal + v_price * v_qty;
    v_pieces := v_pieces + v_qty;
  end loop;

  v_pct := _discount_pct(v_pieces);
  v_total := round(v_subtotal * (100 - v_pct) / 100) + coalesce(p_delivery,0);
  v_code := _new_order_code();

  insert into orders (customer_name, phone, city, payment, delivery_fee,
                      discount_pct, subtotal, total, notes, code)
  values (left(p_name,100), left(p_phone,30), left(p_city,100), left(p_payment,50),
          coalesce(p_delivery,0), v_pct, v_subtotal, v_total, left(p_notes,1000), v_code)
  returning id into v_order_id;

  insert into order_items (order_id, product_name, qty, unit_price, unit_cost)
  select v_order_id, left(x->>'name',200), (x->>'qty')::int,
         (x->>'price')::numeric, (x->>'cost')::numeric
  from jsonb_array_elements(v_new) x;

  perform _stock_take(v_order_id);
  return v_code;
end $$;

revoke all on function public.place_order(text,text,text,text,numeric,numeric,jsonb,text) from public;
grant execute on function public.place_order(text,text,text,text,numeric,numeric,jsonb,text) to anon, authenticated;

-- ---------- lookup by code, phone, or both ----------
drop function if exists public.find_orders(bigint,text);
drop function if exists public.track_order(bigint,text);

create or replace function public.find_orders(p_code integer default null, p_phone text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  k text := _phone_key(p_phone);
  res jsonb := '[]'::jsonb;
  r record;
begin
  if length(k) < 7 then k := ''; end if;
  if p_code is null and k = '' then return res; end if;

  for r in
    select id from orders
    where (p_code is null or code = p_code)
      and (k = '' or _phone_key(phone) = k)
    order by id desc
    limit 20
  loop
    res := res || jsonb_build_array(
      _order_json(r.id) || jsonb_build_object('full', (p_code is not null and k <> '')));
  end loop;
  return res;
end $$;

revoke all on function public.find_orders(integer,text) from public;
grant execute on function public.find_orders(integer,text) to anon, authenticated;

-- ---------- customer edit (new / preparing) with the new discount tiers ----------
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
  v_pct := _discount_pct(v_pieces);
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

revoke all on function public.update_my_order(bigint,text,jsonb) from public;
grant execute on function public.update_my_order(bigint,text,jsonb) to anon, authenticated;

-- ---------- image storage (product images + payment receipts) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 3145728, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 3145728,
  allowed_mime_types = array['image/jpeg','image/png','image/webp'];

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('receipts', 'receipts', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 2097152,
  allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "store_admin_files" on storage.objects;
create policy "store_admin_files" on storage.objects for all to authenticated
  using (bucket_id in ('product-images','receipts'))
  with check (bucket_id in ('product-images','receipts'));

drop policy if exists "store_receipt_upload" on storage.objects;
create policy "store_receipt_upload" on storage.objects for insert to anon
  with check (bucket_id = 'receipts');
