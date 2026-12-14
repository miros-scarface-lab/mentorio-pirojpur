ALTER TABLE public.site_admins
  ALTER COLUMN username DROP DEFAULT,
  ALTER COLUMN email DROP DEFAULT;

DELETE FROM auth.users
WHERE email = 'admins@nextgentutors.com';

DROP POLICY IF EXISTS "Admins full site_settings" ON public.site_settings;
CREATE POLICY "Admins full site_settings"
  ON public.site_settings FOR ALL TO authenticated
  USING (public.is_site_admin())
  WITH CHECK (public.is_site_admin());

DROP POLICY IF EXISTS "Admins full tutors" ON public.tutors;
CREATE POLICY "Admins full tutors"
  ON public.tutors FOR ALL TO authenticated
  USING (public.is_site_admin())
  WITH CHECK (public.is_site_admin());

DROP POLICY IF EXISTS "Admins full tuition_posts" ON public.tuition_posts;
CREATE POLICY "Admins full tuition_posts"
  ON public.tuition_posts FOR ALL TO authenticated
  USING (public.is_site_admin())
  WITH CHECK (public.is_site_admin());

DROP POLICY IF EXISTS "Admins full testimonials" ON public.testimonials;
CREATE POLICY "Admins full testimonials"
  ON public.testimonials FOR ALL TO authenticated
  USING (public.is_site_admin())
  WITH CHECK (public.is_site_admin());

DROP POLICY IF EXISTS "Admins full site_admins" ON public.site_admins;
CREATE POLICY "Admins full site_admins"
  ON public.site_admins FOR ALL TO authenticated
  USING (public.is_site_admin())
  WITH CHECK (public.is_site_admin());
