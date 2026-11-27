update public.site_settings
set phone = null,
    address = null
where phone = '09099999999'
  and address = '121 Oke Baale Rd, Osogbo 230284, Osun'
  and email is null
  and whatsapp is null
  and maps_url is null;

update public.social_links
set enabled = false
where url = '#'
  and lower(label) in ('whatsapp', 'instagram', 'youtube', 'google maps');

update public.testimonials
set published = false
where (name, state, rating, text) in (
  ('Amaka Okafor', 'Lagos, Nigeria', 5, 'The team made every step of finding our new home feel clear, calm, and completely manageable.'),
  ('Tunde Adebayo', 'Oyo, Nigeria', 5, 'They understood what we were looking for and found options that genuinely fit our lifestyle.'),
  ('Ifeoma Nwosu', 'Anambra, Nigeria', 4, 'From the first viewing to the final paperwork, the process felt thoughtful and well organised.'),
  ('David Ekanem', 'Akwa Ibom, Nigeria', 5, 'Their local knowledge and honest advice gave us confidence to make the right investment.'),
  ('Zainab Bello', 'Abuja, Nigeria', 5, 'We found a beautiful place without the usual stress. The attention to detail was exceptional.'),
  ('Kelechi Obi', 'Rivers, Nigeria', 4, 'The recommendations were personal, practical, and always aligned with our budget.'),
  ('Seyi Williams', 'Ogun, Nigeria', 5, 'A seamless experience from start to finish, with a team that was always responsive.'),
  ('Mariam Yusuf', 'Kaduna, Nigeria', 4, 'They helped us see the possibilities in every property and made the decision feel easy.'),
  ('Chinedu Eze', 'Enugu, Nigeria', 5, 'Professional, patient, and genuinely committed to helping us find the right fit.'),
  ('Nneka Umeh', 'Imo, Nigeria', 5, 'The whole search felt refreshingly straightforward. We could not be happier with our new home.'),
  ('Bola Adeyemi', 'Osun, Nigeria', 4, 'Their understanding of the market helped us move quickly and make a smart decision.'),
  ('Fatima Ibrahim', 'Kano, Nigeria', 5, 'Every detail was handled with care, and we always felt like our needs came first.')
);

update public.properties
set published = false
where (title, price, location) in (
  ('4 Bedroom Luxury Duplex', '₦185m', 'Lekki Phase 1, Lagos'),
  ('5 Bedroom Detached Duplex', '₦420m', 'Ikoyi, Lagos'),
  ('3 Bedroom Modern Apartment', '₦95m', 'Victoria Island, Lagos'),
  ('4 Bedroom Family Home', '₦125m', 'Ajah, Lagos'),
  ('3 Bedroom Luxury Apartment', '₦12m yearly', 'Lekki Phase 1, Lagos'),
  ('5 Bedroom Contemporary Duplex', '₦250m', 'Ikeja GRA, Lagos')
);
