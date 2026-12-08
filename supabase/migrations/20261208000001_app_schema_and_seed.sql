create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  phone text not null default '',
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant all on public.profiles to service_role;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles
  for select
  to authenticated
  using (id = (select auth.uid()));

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create table if not exists public.clothing_orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text,
  delivery_address text not null,
  notes text,
  items jsonb not null,
  total_mnt bigint not null check (total_mnt > 0),
  status text not null default 'pending',
  user_id uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.clothing_orders enable row level security;
revoke all on public.clothing_orders from anon, authenticated;
grant select on public.clothing_orders to authenticated;
grant all on public.clothing_orders to service_role;

drop policy if exists "Users can read their own orders" on public.clothing_orders;
create policy "Users can read their own orders"
  on public.clothing_orders
  for select
  to authenticated
  using (user_id = (select auth.uid()));

create table if not exists public.admin_allowlist (
  email text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);

create table if not exists public.admin_login_attempts (
  email text primary key,
  failed_count integer not null default 0,
  locked_until timestamptz
);

alter table public.admin_allowlist enable row level security;
alter table public.admin_login_attempts enable row level security;
revoke all on public.admin_allowlist, public.admin_login_attempts from anon, authenticated;
grant all on public.admin_allowlist, public.admin_login_attempts to service_role;

insert into public.admin_allowlist (email)
values ('tugcuqn@gmail.com')
on conflict (email) do nothing;

revoke all on public.products from anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

drop policy if exists "Anyone can read products" on public.products;
create policy "Anyone can read products"
  on public.products
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products"
  on public.products
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.profiles
      where profiles.id = (select auth.uid()) and profiles.role = 'admin'
    )
  );

drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products"
  on public.products
  for update
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = (select auth.uid()) and profiles.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles
      where profiles.id = (select auth.uid()) and profiles.role = 'admin'
    )
  );

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = (select auth.uid()) and profiles.role = 'admin'
    )
  );

insert into public.products (
  id, name, category, price_mnt, stock, sizes, description, tone, image_position, has_patterns
)
values
  (
    'f1500000-0000-4000-8000-000000000001',
    'Essential футболк',
    'T-shirts',
    59000,
    24,
    array['S', 'M', 'L', 'XL'],
    'Өдөр тутмын үндсэн загвар',
    '#c8c0b2',
    'center',
    true
  ),
  (
    'f1500000-0000-4000-8000-000000000002',
    'Urban худи',
    'Hoodies',
    129000,
    12,
    array['S', 'M', 'L', 'XL'],
    'Зөөлөн даавуун, сул загвар',
    '#aeb8ad',
    'center',
    true
  ),
  (
    'f1500000-0000-4000-8000-000000000003',
    'Relaxed жийнс',
    'Denim',
    159000,
    8,
    array['S', 'M', 'L'],
    'Өдөр тутмын relaxed fit',
    '#7f8a91',
    'center',
    false
  )
on conflict (id) do nothing;
