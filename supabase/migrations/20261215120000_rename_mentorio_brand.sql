ALTER TABLE public.site_settings
  ALTER COLUMN brand_name SET DEFAULT 'Mentorio Pirojpur',
  ALTER COLUMN contact_email SET DEFAULT 'miros.scarface.lab@gmail.com';

UPDATE public.site_settings
SET
  brand_name = 'Mentorio Pirojpur',
  contact_email = 'miros.scarface.lab@gmail.com',
  custom_texts = CASE
    WHEN custom_texts->>'nav_logo_url' = '/Blue_and_Yellow_Modern_Next_Generation_Academy_Logo.png'
    THEN jsonb_set(
      COALESCE(custom_texts, '{}'::jsonb),
      '{nav_logo_url}',
      to_jsonb('/mentorio-pirojpur-logo.png'::text),
      true
    )
    ELSE COALESCE(custom_texts, '{}'::jsonb)
  END,
  updated_at = now()
WHERE singleton = true;

UPDATE public.quick_questions
SET
  answer = replace(
    replace(answer, 'nextgentutors247@gmail.com', 'miros.scarface.lab@gmail.com'),
    '• Web: nextgen-tutors.netlify.app',
    ''
  ),
  updated_at = now()
WHERE answer ILIKE '%nextgentutors247@gmail.com%'
   OR answer ILIKE '%nextgen-tutors.netlify.app%';
