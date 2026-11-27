-- Complete, data-free Supabase setup for a fresh Ridmart project.
-- Existing tables are left in place; CREATE TABLE IF NOT EXISTS never
-- replaces their columns, constraints, policies, or data.
create extension if not exists "pgcrypto";

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  price text not null default '',
  location text not null default '',
  status text not null default 'sale',
  bedrooms integer not null default 0,
  bathrooms integer not null default 0,
  sqft integer not null default 0,
  parking text,
  amenities text[] not null default '{}',
  description text not null default '',
  featured boolean not null default false,
  published boolean not null default false,
  rent_frequency text,
  property_type text,
  year_built integer,
  highlights text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint properties_rent_frequency_check
    check (rent_frequency is null or rent_frequency in ('week', 'month', 'year'))
);

create table if not exists public.property_images (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  image_url text not null,
  label text not null default 'Property image',
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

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

-- Keep this additive for projects where site_settings predates the CMS schema.
alter table public.site_settings
  add column if not exists created_at timestamptz not null default now();

create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null,
  enabled boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.properties enable row level security;
alter table public.property_images enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.site_settings enable row level security;
alter table public.social_links enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'properties' and policyname = 'Public can read published properties') then
    create policy "Public can read published properties" on public.properties
      for select to anon, authenticated using (published = true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'properties' and policyname = 'Authenticated users manage properties') then
    create policy "Authenticated users manage properties" on public.properties
      for all to authenticated using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'property_images' and policyname = 'Public can read published property images') then
    create policy "Public can read published property images" on public.property_images
      for select to anon, authenticated using (
        exists (
          select 1 from public.properties
          where properties.id = property_images.property_id
            and properties.published = true
        )
      );
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'property_images' and policyname = 'Authenticated users manage property images') then
    create policy "Authenticated users manage property images" on public.property_images
      for all to authenticated using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'services' and policyname = 'Public can read published services') then
    create policy "Public can read published services" on public.services
      for select to anon, authenticated using (published = true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'services' and policyname = 'Authenticated users manage services') then
    create policy "Authenticated users manage services" on public.services
      for all to authenticated using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'testimonials' and policyname = 'Public can read published testimonials') then
    create policy "Public can read published testimonials" on public.testimonials
      for select to anon, authenticated using (published = true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'testimonials' and policyname = 'Authenticated users manage testimonials') then
    create policy "Authenticated users manage testimonials" on public.testimonials
      for all to authenticated using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'site_settings' and policyname = 'Public can read site settings') then
    create policy "Public can read site settings" on public.site_settings
      for select to anon, authenticated using (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'site_settings' and policyname = 'Authenticated users manage site settings') then
    create policy "Authenticated users manage site settings" on public.site_settings
      for all to authenticated using (true) with check (true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'social_links' and policyname = 'Public can read enabled links') then
    create policy "Public can read enabled links" on public.social_links
      for select to anon, authenticated using (enabled = true);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'social_links' and policyname = 'Authenticated users manage links') then
    create policy "Authenticated users manage links" on public.social_links
      for all to authenticated using (true) with check (true);
  end if;
end;
$$;

do $$
begin
  if to_regprocedure('public.set_cms_content_updated_at()') is null then
    execute $create$
      create function public.set_cms_content_updated_at()
      returns trigger
      language plpgsql
      set search_path = ''
      as $function$
      begin
        new.updated_at = now();
        return new;
      end;
      $function$
    $create$;
  end if;
end;
$$;

do $$
begin
  if not exists (select 1 from pg_trigger where tgrelid = 'public.services'::regclass and tgname = 'services_set_updated_at' and not tgisinternal) then
    create trigger services_set_updated_at before update on public.services
      for each row execute function public.set_cms_content_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgrelid = 'public.testimonials'::regclass and tgname = 'testimonials_set_updated_at' and not tgisinternal) then
    create trigger testimonials_set_updated_at before update on public.testimonials
      for each row execute function public.set_cms_content_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgrelid = 'public.site_settings'::regclass and tgname = 'site_settings_set_updated_at' and not tgisinternal) then
    create trigger site_settings_set_updated_at before update on public.site_settings
      for each row execute function public.set_cms_content_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgrelid = 'public.social_links'::regclass and tgname = 'social_links_set_updated_at' and not tgisinternal) then
    create trigger social_links_set_updated_at before update on public.social_links
      for each row execute function public.set_cms_content_updated_at();
  end if;
end;
$$;

-- Table grants are required in addition to RLS policies for PostgREST access.
grant usage on schema public to anon, authenticated;
grant select on public.properties, public.property_images, public.services,
  public.testimonials, public.site_settings, public.social_links
  to anon, authenticated;
grant insert, update, delete on public.properties, public.property_images,
  public.services, public.testimonials, public.site_settings, public.social_links
  to authenticated;

-- Do not change the visibility of an already configured bucket.
insert into storage.buckets (id, name, public)
values ('ridmart-images', 'ridmart-images', true)
on conflict (id) do nothing;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'Public can read ridmart images') then
    create policy "Public can read ridmart images" on storage.objects
      for select to anon, authenticated using (bucket_id = 'ridmart-images');
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'Authenticated users upload ridmart images') then
    create policy "Authenticated users upload ridmart images" on storage.objects
      for insert to authenticated with check (bucket_id = 'ridmart-images');
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'Authenticated users update ridmart images') then
    create policy "Authenticated users update ridmart images" on storage.objects
      for update to authenticated using (bucket_id = 'ridmart-images') with check (bucket_id = 'ridmart-images');
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname = 'Authenticated users delete ridmart images') then
    create policy "Authenticated users delete ridmart images" on storage.objects
      for delete to authenticated using (bucket_id = 'ridmart-images');
  end if;
end;
$$;
