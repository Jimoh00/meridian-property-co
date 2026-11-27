-- Apply this schema-only setup without inserting demo or placeholder content.
-- Requires the existing public.properties and public.property_images tables.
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

alter table public.properties enable row level security;
alter table public.property_images enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.site_settings enable row level security;
alter table public.social_links enable row level security;

drop policy if exists "Public can read published properties" on public.properties;
drop policy if exists "Authenticated users manage properties" on public.properties;
drop policy if exists "Public can read published property images" on public.property_images;
drop policy if exists "Authenticated users manage property images" on public.property_images;
drop policy if exists "Public can read published services" on public.services;
drop policy if exists "Authenticated users manage services" on public.services;
drop policy if exists "Public can read published testimonials" on public.testimonials;
drop policy if exists "Authenticated users manage testimonials" on public.testimonials;
drop policy if exists "Public can read site settings" on public.site_settings;
drop policy if exists "Authenticated users manage site settings" on public.site_settings;
drop policy if exists "Public can read enabled links" on public.social_links;
drop policy if exists "Authenticated users manage links" on public.social_links;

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

create policy "Public can read published services"
  on public.services for select using (published = true);
create policy "Authenticated users manage services"
  on public.services for all to authenticated using (true) with check (true);
create policy "Public can read published testimonials"
  on public.testimonials for select using (published = true);
create policy "Authenticated users manage testimonials"
  on public.testimonials for all to authenticated using (true) with check (true);
create policy "Public can read site settings"
  on public.site_settings for select using (true);
create policy "Authenticated users manage site settings"
  on public.site_settings for all to authenticated using (true) with check (true);
create policy "Public can read enabled links"
  on public.social_links for select using (enabled = true);
create policy "Authenticated users manage links"
  on public.social_links for all to authenticated using (true) with check (true);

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
