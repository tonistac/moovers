create table leads (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('quote', 'booking', 'contact')),
  name text not null,
  email text not null,
  phone text,
  origin_address text,
  destination_address text,
  property_size text,
  preferred_date date,
  preferred_time_slot text,
  message text,
  status text not null default 'new' check (status in ('new','contacted','scheduled','completed','cancelled')),
  created_at timestamptz not null default now()
);

alter table leads enable row level security;

create policy "anyone can submit a lead" on leads
  for insert to anon with check (true);

create policy "admin can read leads" on leads
  for select to authenticated using (true);

create policy "admin can update leads" on leads
  for update to authenticated using (true);
