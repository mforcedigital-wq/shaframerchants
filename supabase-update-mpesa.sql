-- M-Pesa order support (run in Supabase → SQL Editor if you already ran the first schema)
alter table public.orders add column if not exists order_ref text;

create or replace function public.place_order(o jsonb) returns uuid
language plpgsql security definer set search_path = public as $$
declare oid uuid; it jsonb; reduce boolean := coalesce(o->>'reduceStock','true') <> 'false';
begin
  insert into public.orders(customer_name, phone, location, items_summary, order_items, subtotal, total, payment, status, order_ref)
  values (left(o->>'name',120), left(o->>'phone',40), left(o->>'location',300), left(o->>'items',2000),
          coalesce(o->'orderItems','[]'::jsonb), (o->>'subtotal')::numeric, (o->>'total')::numeric, left(o->>'payment',40),
          case when o->>'status' = 'awaiting_payment' then 'awaiting_payment' else 'new' end, left(o->>'orderRef',80))
  returning id into oid;
  if reduce then
    for it in select * from jsonb_array_elements(coalesce(o->'orderItems','[]'::jsonb)) loop
      update public.products set stock = greatest(0, stock - coalesce((it->>'qty')::int,0)) where name = it->>'name';
    end loop;
  end if;
  return oid;
end $$;
grant execute on function public.place_order(jsonb) to anon, authenticated;

-- When staff mark an M-Pesa order paid, take the stock off then.
create or replace function public.on_order_paid() returns trigger
language plpgsql security definer set search_path = public as $$
declare it jsonb;
begin
  if new.status = 'paid' and old.status = 'awaiting_payment' then
    for it in select * from jsonb_array_elements(coalesce(new.order_items,'[]'::jsonb)) loop
      update public.products set stock = greatest(0, stock - coalesce((it->>'qty')::int,0)) where name = it->>'name';
    end loop;
  end if;
  return new;
end $$;
drop trigger if exists orders_paid on public.orders;
create trigger orders_paid after update of status on public.orders for each row execute function public.on_order_paid();
