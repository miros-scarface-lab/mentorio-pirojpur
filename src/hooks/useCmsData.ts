import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { CmsData, SiteSettings, TestimonialRecord, TuitionPost, Tutor, QuickQuestionRecord } from '@/types/cms';

export const CMS_CACHE_KEY = 'mentorio_cms_data_cache_v3';

function getInitialData(): CmsData {
  if (typeof window !== 'undefined') {
    try {
      const cached = localStorage.getItem(CMS_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed === 'object') {
          return {
            settings: parsed.settings || null,
            tutors: Array.isArray(parsed.tutors) ? parsed.tutors : [],
            tuitionPosts: Array.isArray(parsed.tuitionPosts) ? parsed.tuitionPosts : [],
            testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : [],
            quickQuestions: Array.isArray(parsed.quickQuestions) ? parsed.quickQuestions : [],
          };
        }
      }
    } catch {
      // ignore JSON parse error
    }
  }

  return {
    settings: null,
    tutors: [],
    tuitionPosts: [],
    testimonials: [],
    quickQuestions: [],
  };
}

export function useCmsData() {
  const [data, setData] = useState<CmsData>(getInitialData);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const load = useCallback(async () => {
    setErrorMessage('');
    try {
      const [settingsResult, tutorsResult, tuitionResult, testimonialsResult, questionsResult] = await Promise.all([
        supabase.from('site_settings').select('*').maybeSingle<SiteSettings>(),
        supabase.from('tutors').select('*').order('created_at', { ascending: false }),
        supabase.from('tuition_posts').select('*').eq('is_active', true).order('created_at', { ascending: false }),
        supabase.from('testimonials').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
        supabase.from('quick_questions').select('*').order('sort_order', { ascending: true }),
      ]);

      if (settingsResult.error) {
        console.error('Settings error:', settingsResult.error);
        setErrorMessage(settingsResult.error.message);
      } else if (!settingsResult.data) {
        setErrorMessage('No site_settings row was returned by Supabase.');
      }
      if (tutorsResult.error) console.error('Tutors error:', tutorsResult.error);
      if (tuitionResult.error) console.error('Tuition error:', tuitionResult.error);
      if (testimonialsResult.error) console.error('Testimonials error:', testimonialsResult.error);
      if (questionsResult.error) console.error('Questions error:', questionsResult.error);

      const settingsData = settingsResult.data as SiteSettings | null;
      const rawCustomTexts = settingsData?.custom_texts || {};

      const tutorsList = (tutorsResult.data ?? []).map((tutor: any) => {
        const fallbackProjects = rawCustomTexts[`tutor_projects_${tutor.id}`];
        return {
          ...tutor,
          department: typeof tutor.department === 'string' ? tutor.department : '',
          student_level: typeof tutor.student_level === 'string' ? tutor.student_level : '',
          whatsapp_number: typeof tutor.whatsapp_number === 'string' && tutor.whatsapp_number
            ? tutor.whatsapp_number
            : '',
          headline: typeof tutor.headline === 'string' ? tutor.headline : '',
          bio: typeof tutor.bio === 'string' ? tutor.bio : '',
          subjects: Array.isArray(tutor.subjects) ? tutor.subjects.filter(Boolean) : [],
          location: typeof tutor.location === 'string' ? tutor.location : '',
          avatar_url: typeof tutor.avatar_url === 'string' ? tutor.avatar_url : '',
          rating: Number.isFinite(Number(tutor.rating)) ? Number(tutor.rating) : 0,
          is_verified: Boolean(tutor.is_verified),
          is_featured: Boolean(tutor.is_featured),
          projects: (Array.isArray(tutor.projects) && tutor.projects.length > 0)
            ? tutor.projects
            : (Array.isArray(fallbackProjects) ? fallbackProjects : []),
        };
      }) as Tutor[];

      // Sort featured tutors first
      tutorsList.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));

      setData((currentData) => {
        const freshData: CmsData = {
          settings: settingsData || currentData.settings,
          tutors: tutorsList,
          tuitionPosts: (tuitionResult.data ?? []) as TuitionPost[],
          testimonials: (testimonialsResult.data ?? []) as TestimonialRecord[],
          quickQuestions: (questionsResult.data ?? []) as QuickQuestionRecord[],
        };

        try {
          localStorage.setItem(CMS_CACHE_KEY, JSON.stringify(freshData));
        } catch {
          console.warn('Could not cache public CMS content in local storage.');
        }
        return freshData;
      });
    } catch (error) {
      console.error('Could not load public CMS content', error);
      setErrorMessage(error instanceof Error ? error.message : 'Unknown CMS loading error.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();

    const handleSync = () => {
      void load();
    };
    window.addEventListener('mentorio_cms_updated', handleSync);
    window.addEventListener('storage', handleSync);

    return () => {
      window.removeEventListener('mentorio_cms_updated', handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, [load]);

  return { data, loading, error: errorMessage, reload: load };
}
