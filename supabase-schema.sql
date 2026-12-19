-- Shafra Merchants — Supabase setup. Run once in Supabase → SQL Editor.

create table if not exists public.products (
  id bigint primary key,
  name text not null,
  cat text not null default 'Accessories',
  price numeric not null default 0,
  old_price numeric,
  emoji text default '📦',
  tag text,
  description text,
  stock integer not null default 0,
  rating numeric default 4.0,
  image text default '',
  images jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text,
  phone text,
  location text,
  items_summary text,
  order_items jsonb not null default '[]'::jsonb,
  subtotal numeric,
  total numeric,
  payment text,
  status text not null default 'new'
);

-- Who may use the admin panel (create the login in Authentication → Users first)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'staff' check (role in ('admin','staff'))
);

create or replace function public.is_staff() returns boolean
language sql security definer set search_path = public stable as
$$ select exists (select 1 from public.admin_users where user_id = auth.uid()) $$;

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.admin_users enable row level security;

create policy "products public read" on public.products for select using (true);
create policy "products staff write" on public.products for all
  using (public.is_staff()) with check (public.is_staff());

create policy "orders staff all" on public.orders for all
  using (public.is_staff()) with check (public.is_staff());

create policy "admin_users read own" on public.admin_users for select
  using (user_id = auth.uid());

-- Customers can't write to orders directly; they call this function.
create or replace function public.place_order(o jsonb) returns uuid
language plpgsql security definer set search_path = public as $$
declare oid uuid; it jsonb;
begin
  insert into public.orders(customer_name, phone, location, items_summary, order_items, subtotal, total, payment)
  values (left(o->>'name',120), left(o->>'phone',40), left(o->>'location',300), left(o->>'items',2000),
          coalesce(o->'orderItems','[]'::jsonb), (o->>'subtotal')::numeric, (o->>'total')::numeric, left(o->>'payment',40))
  returning id into oid;
  for it in select * from jsonb_array_elements(coalesce(o->'orderItems','[]'::jsonb)) loop
    update public.products set stock = greatest(0, stock - coalesce((it->>'qty')::int,0))
    where name = it->>'name';
  end loop;
  return oid;
end $$;
grant execute on function public.place_order(jsonb) to anon, authenticated;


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

-- Image storage (public read, staff write)
insert into storage.buckets (id, name, public) values ('product-images','product-images',true)
on conflict (id) do nothing;
create policy "images public read" on storage.objects for select using (bucket_id = 'product-images');
create policy "images staff write" on storage.objects for all
  using (bucket_id = 'product-images' and public.is_staff())
  with check (bucket_id = 'product-images' and public.is_staff());

-- AFTER creating your admin user in Authentication → Users, run (put your email):
-- insert into public.admin_users(user_id, role)
--   select id, 'admin' from auth.users where email = 'you@example.com';
