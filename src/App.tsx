import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import Stats from '@/components/Stats';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Directory from '@/components/Directory';
import AdminPanel from '@/components/AdminPanel';
import TutorsPage from '@/components/TutorsPage';
import TuitionRequestPage from '@/components/TuitionRequestPage';
import QuickInfoWidget from '@/components/QuickInfoWidget';
import { useCmsData } from '@/hooks/useCmsData';
export { navigate } from '@/lib/navigation';

function App() {
  const { data, loading, error } = useCmsData();
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => {
    const settings = data.settings;
    const logoUrl = settings?.custom_texts?.nav_logo_url || '';
    const pageTitle = currentPath === '/tutors'
      ? settings?.custom_texts?.seo_tutors_title || settings?.custom_texts?.tutors_page_title
      : currentPath === '/request-tuition'
        ? settings?.custom_texts?.seo_request_title || settings?.custom_texts?.request_title
        : currentPath === '/admin'
          ? settings?.custom_texts?.seo_admin_title
          : settings?.custom_texts?.seo_home_title || settings?.hero_title;
    const fullTitle = pageTitle && settings?.brand_name
      ? `${settings.brand_name} | ${pageTitle}`
      : pageTitle || settings?.brand_name || '';
    document.title = fullTitle;
    const description = settings?.custom_texts?.seo_description;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
      document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
    }
    if (fullTitle) {
      document.querySelector('meta[name="title"]')?.setAttribute('content', fullTitle);
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', fullTitle);
      document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', fullTitle);
    }
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    const socialImage = logoUrl.startsWith('/')
      ? `${window.location.origin}${logoUrl}`
      : logoUrl;
    if (favicon) {
      if (logoUrl) favicon.href = socialImage;
      else favicon.removeAttribute('href');
    }
    for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
      const imageMeta = document.querySelector<HTMLMetaElement>(selector);
      if (!imageMeta) continue;
      if (socialImage) imageMeta.content = socialImage;
      else imageMeta.removeAttribute('content');
    }
  }, [currentPath, data.settings]);

  // Admin Dashboard has NO chat widget
  if (currentPath === '/admin') {
    return <AdminPanel />;
  }

  const settings = data.settings;

  if (loading && !settings) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 sm:p-10" aria-busy="true">
        <div className="container-max space-y-8 animate-pulse">
          <div className="h-14 max-w-7xl rounded-2xl bg-white border border-slate-200" />
          <div className="h-72 rounded-3xl bg-indigo-100/70" />
          <div className="grid md:grid-cols-3 gap-5">
            {[0, 1, 2].map((item) => <div key={item} className="h-40 rounded-2xl bg-white border border-slate-200" />)}
          </div>
        </div>
      </div>
    );
  }

  if (!settings) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div role="alert" className="max-w-lg rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-lg">
          <h1 className="text-xl font-bold text-slate-900">ওয়েবসাইটের তথ্য পাওয়া যাচ্ছে না</h1>
          <p className="mt-2 text-sm text-slate-600">Supabase-এর site_settings টেবিল ও কনটেন্ট লোডিং যাচাই করুন।</p>
          {error && <p className="mt-3 break-words text-xs text-rose-700">{error}</p>}
        </div>
      </main>
    );
  }

  const renderContent = () => {
    if (currentPath === '/tutors') {
      return (
        <TutorsPage
          tutors={data.tutors}
          brandName={settings?.brand_name}
          settings={settings}
        />
      );
    }

    if (currentPath === '/request-tuition') {
      return (
        <TuitionRequestPage
          settings={settings}
          brandName={settings?.brand_name}
        />
      );
    }

    // Default: Home page
    return (
      <>
        <Navbar settings={settings} />
        <main>
          <Hero
            settings={settings}
            title={settings?.hero_title}
            description={settings?.hero_description}
            badgeText={settings?.hero_badge_text}
            imageUrl={settings?.hero_image_url}
          />
          <Directory
            settings={settings}
            tutors={data.tutors}
            loading={loading && data.tutors.length === 0}
            title={settings?.directory_title}
            subtitle={settings?.directory_subtitle}
          />
          <Features settings={settings} title={settings?.features_title} subtitle={settings?.features_subtitle} />
          <HowItWorks settings={settings} title={settings?.how_it_works_title} subtitle={settings?.how_it_works_subtitle} />
          <Testimonials
            settings={settings}
            items={data.testimonials}
            title={settings?.testimonials_title}
            subtitle={settings?.testimonials_subtitle}
          />
          <Stats settings={settings} />
          <CTA
            settings={settings}
            title={settings?.cta_title}
            description={settings?.cta_description}
            badgeText={settings?.cta_badge_text}
          />
        </main>
        <Footer
          settings={settings}
          brandName={settings?.brand_name}
          description={settings?.footer_description}
          email={settings?.contact_email}
          phone={settings?.contact_phone}
          location={settings?.location}
        />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      {renderContent()}
      {/* Quick Info Chat Widget - Available on EVERY page except /admin */}
      <QuickInfoWidget settings={data.settings} questions={data.quickQuestions} />
    </div>
  );
}

export default App;
