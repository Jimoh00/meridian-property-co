-- Add the CMS content schema without changing the existing property system.
create extension if not exists "pgcrypto";

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  image text,
  published boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  state text,
  text text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  published boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  phone text,
  whatsapp text,
  email text,
  address text,
  maps_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null,
  enabled boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- If an earlier setup created site_settings before created_at was included,
-- add it without replacing or deleting any contact records.
alter table public.site_settings
  add column if not exists created_at timestamptz not null default now();

alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.site_settings enable row level security;
alter table public.social_links enable row level security;

drop policy if exists "Public can read published services" on public.services;
drop policy if exists "Authenticated users manage services" on public.services;
drop policy if exists "Public can read published testimonials" on public.testimonials;
drop policy if exists "Authenticated users manage testimonials" on public.testimonials;
drop policy if exists "Public can read site settings" on public.site_settings;
drop policy if exists "Authenticated users manage site settings" on public.site_settings;
drop policy if exists "Public can read enabled links" on public.social_links;
drop policy if exists "Authenticated users manage links" on public.social_links;

create policy "Public can read published services"
  on public.services for select to anon, authenticated
  using (published = true);
create policy "Authenticated users manage services"
  on public.services for all to authenticated
  using (true) with check (true);

create policy "Public can read published testimonials"
  on public.testimonials for select to anon, authenticated
  using (published = true);
create policy "Authenticated users manage testimonials"
  on public.testimonials for all to authenticated
  using (true) with check (true);

create policy "Public can read site settings"
  on public.site_settings for select to anon, authenticated
  using (true);
create policy "Authenticated users manage site settings"
  on public.site_settings for all to authenticated
  using (true) with check (true);

create policy "Public can read enabled links"
  on public.social_links for select to anon, authenticated
  using (enabled = true);
create policy "Authenticated users manage links"
  on public.social_links for all to authenticated
  using (true) with check (true);

grant select on public.services, public.testimonials, public.site_settings, public.social_links to anon, authenticated;
grant insert, update, delete on public.services, public.testimonials, public.site_settings, public.social_links to authenticated;

create or replace function public.set_cms_content_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_cms_content_updated_at();

drop trigger if exists testimonials_set_updated_at on public.testimonials;
create trigger testimonials_set_updated_at
  before update on public.testimonials
  for each row execute function public.set_cms_content_updated_at();

drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
  before update on public.site_settings
  for each row execute function public.set_cms_content_updated_at();

drop trigger if exists social_links_set_updated_at on public.social_links;
create trigger social_links_set_updated_at
  before update on public.social_links
  for each row execute function public.set_cms_content_updated_at();

-- Preserve the copy already used by the public site and older CMS setup SQL.
insert into public.services (title, description, image, published, display_order)
select seed.title, seed.description, seed.image, true, seed.display_order
from (values
  ('Property sales', 'Make the most of your property with positioning and guidance from valuation to close.', '/services/property-sales.jpg', 1),
  ('Property rentals', 'Find a home that fits your day-to-day, with less friction and more personal attention.', '/services/property-rentals.jpg', 2),
  ('Property management', 'Reliable oversight and responsive care for the place you own or look after.', '/services/property-management.jpg', 3)
) as seed(title, description, image, display_order)
where not exists (
  select 1 from public.services existing where existing.title = seed.title
);

insert into public.testimonials (name, state, rating, text, published, display_order)
select seed.name, seed.state, seed.rating, seed.text, false, seed.display_order
from (values
  ('Amaka Okafor', 'Lagos, Nigeria', 5, 'The team made every step of finding our new home feel clear, calm, and completely manageable.', 1),
  ('Tunde Adebayo', 'Oyo, Nigeria', 5, 'They understood what we were looking for and found options that genuinely fit our lifestyle.', 2),
  ('Ifeoma Nwosu', 'Anambra, Nigeria', 4, 'From the first viewing to the final paperwork, the process felt thoughtful and well organised.', 3),
  ('David Ekanem', 'Akwa Ibom, Nigeria', 5, 'Their local knowledge and honest advice gave us confidence to make the right investment.', 4),
  ('Zainab Bello', 'Abuja, Nigeria', 5, 'We found a beautiful place without the usual stress. The attention to detail was exceptional.', 5),
  ('Kelechi Obi', 'Rivers, Nigeria', 4, 'The recommendations were personal, practical, and always aligned with our budget.', 6),
  ('Seyi Williams', 'Ogun, Nigeria', 5, 'A seamless experience from start to finish, with a team that was always responsive.', 7),
  ('Mariam Yusuf', 'Kaduna, Nigeria', 4, 'They helped us see the possibilities in every property and made the decision feel easy.', 8),
  ('Chinedu Eze', 'Enugu, Nigeria', 5, 'Professional, patient, and genuinely committed to helping us find the right fit.', 9),
  ('Nneka Umeh', 'Imo, Nigeria', 5, 'The whole search felt refreshingly straightforward. We could not be happier with our new home.', 10),
  ('Bola Adeyemi', 'Osun, Nigeria', 4, 'Their understanding of the market helped us move quickly and make a smart decision.', 11),
  ('Fatima Ibrahim', 'Kano, Nigeria', 5, 'Every detail was handled with care, and we always felt like our needs came first.', 12)
) as seed(name, state, rating, text, display_order)
where not exists (
  select 1 from public.testimonials existing
  where existing.name = seed.name and existing.text = seed.text
);

insert into public.social_links (label, url, enabled, display_order)
select seed.label, seed.url, false, seed.display_order
from (values
  ('Whatsapp', '#', 1),
  ('Instagram', '#', 2),
  ('Youtube', '#', 3),
  ('Google Maps', '#', 4)
) as seed(label, url, display_order)
where not exists (
  select 1 from public.social_links existing
  where lower(existing.label) = lower(seed.label)
);

notify pgrst, 'reload schema';
