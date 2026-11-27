-- Run this after the existing properties/property_images schema.
-- Use cms-schema.sql instead when only schema and policies are needed without demo rows.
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

alter table public.site_settings
  add column if not exists created_at timestamptz not null default now();

-- Property and gallery tables pre-date this CMS setup. Keep public reads limited
-- to published listings while allowing signed-in editors to manage all records.
alter table public.properties enable row level security;
alter table public.property_images enable row level security;

drop policy if exists "Public can read published properties" on public.properties;
drop policy if exists "Authenticated users manage properties" on public.properties;
drop policy if exists "Public can read published property images" on public.property_images;
drop policy if exists "Authenticated users manage property images" on public.property_images;

create policy "Public can read published properties"
  on public.properties for select to anon, authenticated
  using (published = true);
create policy "Authenticated users manage properties"
  on public.properties for all to authenticated
  using (true) with check (true);
create policy "Public can read published property images"
  on public.property_images for select to anon, authenticated
  using (
    exists (
      select 1 from public.properties
      where properties.id = property_images.property_id
        and properties.published = true
    )
  );
create policy "Authenticated users manage property images"
  on public.property_images for all to authenticated
  using (true) with check (true);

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

create policy "Public can read published services" on public.services for select using (published = true);
create policy "Authenticated users manage services" on public.services for all to authenticated using (true) with check (true);
create policy "Public can read published testimonials" on public.testimonials for select using (published = true);
create policy "Authenticated users manage testimonials" on public.testimonials for all to authenticated using (true) with check (true);
create policy "Public can read site settings" on public.site_settings for select using (true);
create policy "Authenticated users manage site settings" on public.site_settings for all to authenticated using (true) with check (true);
create policy "Public can read enabled links" on public.social_links for select using (enabled = true);
create policy "Authenticated users manage links" on public.social_links for all to authenticated using (true) with check (true);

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
create trigger services_set_updated_at before update on public.services
for each row execute function public.set_cms_content_updated_at();
drop trigger if exists testimonials_set_updated_at on public.testimonials;
create trigger testimonials_set_updated_at before update on public.testimonials
for each row execute function public.set_cms_content_updated_at();
drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at before update on public.site_settings
for each row execute function public.set_cms_content_updated_at();
drop trigger if exists social_links_set_updated_at on public.social_links;
create trigger social_links_set_updated_at before update on public.social_links
for each row execute function public.set_cms_content_updated_at();

insert into public.services (title, description, image, display_order)
select * from (values
  ('Property sales', 'Make the most of your property with positioning and guidance from valuation to close.', '/services/property-sales.jpg', 1),
  ('Property rentals', 'Find a home that fits your day-to-day, with less friction and more personal attention.', '/services/property-rentals.jpg', 2),
  ('Property management', 'Reliable oversight and responsive care for the place you own or look after.', '/services/property-management.jpg', 3)
) as seed(title, description, image, display_order)
where not exists (select 1 from public.services);

insert into public.testimonials (name, state, rating, text, published, display_order)
select seed.name, seed.state, seed.rating, seed.text, false, seed.display_order from (values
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
where not exists (select 1 from public.testimonials);

-- Preserve a showcase catalogue when the properties table is still empty.
do $$
begin
  if not exists (select 1 from public.properties) then
    insert into public.properties (title, price, location, status, bedrooms, bathrooms, sqft, description, featured, published)
    values
      ('4 Bedroom Luxury Duplex', '₦185m', 'Lekki Phase 1, Lagos', 'sale', 4, 5, 3200, 'A polished family duplex with generous living spaces, a fitted kitchen, private garden and excellent access to Lekki''s best schools and amenities.', true, false),
      ('5 Bedroom Detached Duplex', '₦420m', 'Ikoyi, Lagos', 'sale', 5, 6, 5100, 'An elegant detached home in a quiet Ikoyi lane with ensuite bedrooms, a swimming pool, staff quarters and secure off-street parking.', true, false),
      ('3 Bedroom Modern Apartment', '₦95m', 'Victoria Island, Lagos', 'sale', 3, 4, 1850, 'A bright contemporary apartment with clean lines, skyline views, fitted interiors and 24-hour estate security in the heart of Victoria Island.', true, false),
      ('4 Bedroom Family Home', '₦125m', 'Ajah, Lagos', 'sale', 4, 5, 2900, 'A welcoming family residence with an open-plan lounge, private compound, fitted kitchen and room to grow in a well-managed estate.', false, false),
      ('3 Bedroom Luxury Apartment', '₦12m yearly', 'Lekki Phase 1, Lagos', 'rent', 3, 4, 2100, 'A fully serviced apartment with a calm modern interior, balcony, backup power and easy access to restaurants, schools and the expressway.', false, false),
      ('5 Bedroom Contemporary Duplex', '₦250m', 'Ikeja GRA, Lagos', 'sale', 5, 6, 4300, 'A substantial contemporary duplex with a double-volume entrance, private garden, family lounge and premium finishes in Ikeja GRA.', false, false);
  end if;
end $$;

-- These gallery rows are an idempotent fallback for the existing public demo
-- assets. The seed-showcase script uploads the same assets into the configured
-- Storage bucket and rewrites these URLs for deployments that require ownership.
insert into public.property_images (property_id, image_url, label, display_order)
select p.id, seed.image_url, seed.label, seed.display_order
from public.properties p
join (values
  ('4 Bedroom Luxury Duplex', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop', 'Exterior', 0),
  ('4 Bedroom Luxury Duplex', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop', 'Living Room', 1),
  ('4 Bedroom Luxury Duplex', 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop', 'Kitchen', 2),
  ('4 Bedroom Luxury Duplex', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop', 'Master Bedroom', 3),
  ('5 Bedroom Detached Duplex', 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop', 'Exterior', 0),
  ('5 Bedroom Detached Duplex', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop', 'Living Room', 1),
  ('5 Bedroom Detached Duplex', 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=1600&auto=format&fit=crop', 'Dining Area', 2),
  ('5 Bedroom Detached Duplex', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1600&auto=format&fit=crop', 'Bedroom', 3),
  ('3 Bedroom Modern Apartment', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop', 'Living Room', 0),
  ('3 Bedroom Modern Apartment', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop', 'Kitchen', 1),
  ('3 Bedroom Modern Apartment', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop', 'Bedroom', 2),
  ('3 Bedroom Modern Apartment', 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=1600&auto=format&fit=crop', 'Balcony', 3),
  ('4 Bedroom Family Home', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop', 'Exterior', 0),
  ('4 Bedroom Family Home', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop', 'Living Room', 1),
  ('4 Bedroom Family Home', 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop', 'Kitchen', 2),
  ('4 Bedroom Family Home', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1600&auto=format&fit=crop', 'Garden', 3),
  ('3 Bedroom Luxury Apartment', 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=1600&auto=format&fit=crop', 'Living Room', 0),
  ('3 Bedroom Luxury Apartment', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop', 'Kitchen', 1),
  ('3 Bedroom Luxury Apartment', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop', 'Master Bedroom', 2),
  ('3 Bedroom Luxury Apartment', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop', 'Bathroom', 3),
  ('5 Bedroom Contemporary Duplex', 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop', 'Exterior', 0),
  ('5 Bedroom Contemporary Duplex', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop', 'Living Room', 1),
  ('5 Bedroom Contemporary Duplex', 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop', 'Kitchen', 2),
  ('5 Bedroom Contemporary Duplex', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1600&auto=format&fit=crop', 'Pool', 3)
) as seed(title, image_url, label, display_order) on seed.title = p.title
where not exists (
  select 1 from public.property_images existing
  where existing.property_id = p.id and existing.display_order = seed.display_order
);

insert into public.social_links (label, url, enabled, display_order)
select seed.label, seed.url, false, seed.display_order from (values
  ('Whatsapp', '#', 1),
  ('Instagram', '#', 2),
  ('Youtube', '#', 3),
  ('Google Maps', '#', 4)
) as seed(label, url, display_order)
where not exists (select 1 from public.social_links);
