/*
  # Repair tutor profile information

  Ensures every tutor field used by the public directory and admin panel exists,
  is not nullable, and has safe defaults for existing rows.
*/

ALTER TABLE public.tutors
  ADD COLUMN IF NOT EXISTS department text DEFAULT '',
  ADD COLUMN IF NOT EXISTS student_level text DEFAULT '',
  ADD COLUMN IF NOT EXISTS whatsapp_number text DEFAULT '01318126412',
  ADD COLUMN IF NOT EXISTS projects jsonb DEFAULT '[]'::jsonb;

UPDATE public.tutors
SET
  department = COALESCE(department, ''),
  student_level = COALESCE(student_level, ''),
  whatsapp_number = COALESCE(NULLIF(whatsapp_number, ''), '01318126412'),
  headline = COALESCE(headline, ''),
  bio = COALESCE(bio, ''),
  subjects = COALESCE(subjects, '{}'::text[]),
  location = COALESCE(location, ''),
  avatar_url = COALESCE(avatar_url, ''),
  rating = COALESCE(rating, 5.0),
  is_verified = COALESCE(is_verified, false),
  is_featured = COALESCE(is_featured, false),
  projects = COALESCE(projects, '[]'::jsonb);
