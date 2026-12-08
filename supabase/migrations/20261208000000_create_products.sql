create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price_mnt integer not null check (price_mnt > 0),
  stock integer not null default 0 check (stock >= 0),
  sizes text[] not null default array['S', 'M', 'L']::text[],
  description text not null default '',
  tone text not null default '#c8c0b2',
  image_position text not null default 'center',
  has_patterns boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

grant select on public.products to anon, authenticated;

drop policy if exists "Anyone can read products" on public.products;
create policy "Anyone can read products"
  on public.products
  for select
  to anon, authenticated
  using (true);
