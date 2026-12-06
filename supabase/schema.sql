-- Ejecuta este script en Supabase > SQL Editor

-- Reservas de sesiones de los clientes
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  date date not null,
  time text not null,
  topic text not null default '',
  status text not null default 'confirmada' check (status in ('confirmada', 'cancelada')),
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

create policy "Cada cliente ve sus reservas" on public.bookings
  for select using (auth.uid() = user_id);
create policy "Cada cliente crea sus reservas" on public.bookings
  for insert with check (auth.uid() = user_id);
create policy "Cada cliente actualiza sus reservas" on public.bookings
  for update using (auth.uid() = user_id);

-- Mensajes del formulario de contacto (solo escribe el servidor)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;

-- Pagos registrados por el webhook de Stripe (solo escribe el servidor)
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text unique not null,
  email text,
  plan text,
  amount numeric,
  currency text,
  status text,
  created_at timestamptz not null default now()
);
alter table public.payments enable row level security;
