-- Add optional property metadata without changing existing records or the price type.
alter table public.properties
  add column if not exists rent_frequency text,
  add column if not exists property_type text,
  add column if not exists year_built integer,
  add column if not exists highlights text;

alter table public.properties
  drop constraint if exists properties_rent_frequency_check;

alter table public.properties
  add constraint properties_rent_frequency_check
  check (rent_frequency is null or rent_frequency in ('week', 'month', 'year'));
