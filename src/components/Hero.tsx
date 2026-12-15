import { Search, ArrowRight, Sparkles, GraduationCap, MonitorPlay, BookOpenCheck, ShieldCheck } from 'lucide-react';
import { navigate } from '@/lib/navigation';

import type { SiteSettings } from '@/types/cms';

type HeroProps = {
  settings?: SiteSettings | null;
  title?: string;
  description?: string;
  badgeText?: string;
  imageUrl?: string;
};

export default function Hero({ settings, title, description, badgeText, imageUrl }: HeroProps) {
  const custom = settings?.custom_texts || {};
  const hasImage = Boolean(imageUrl);
  const categoryCards = [
    {
      icon: GraduationCap,
      title: custom.hero_category_1_title || '',
      description: custom.hero_category_1_desc || '',
      tone: 'bg-indigo-50 text-indigo-600',
    },
    {
      icon: MonitorPlay,
      title: custom.hero_category_2_title || '',
      description: custom.hero_category_2_desc || '',
      tone: 'bg-sky-50 text-sky-600',
    },
    {
      icon: Search,
      title: custom.hero_category_3_title || '',
      description: custom.hero_category_3_desc || '',
      tone: 'bg-violet-50 text-violet-600',
    },
    {
      icon: BookOpenCheck,
      title: custom.hero_category_4_title || '',
      description: custom.hero_category_4_desc || '',
      tone: 'bg-emerald-50 text-emerald-600',
    },
  ];

  return (
    <section id="home" className="relative pt-28 pb-10 lg:pt-36 lg:pb-14 overflow-hidden bg-white border-b border-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.12),transparent_38%)] pointer-events-none" />
      <div className="container-max relative z-10">
        <div className={`grid ${hasImage ? 'lg:grid-cols-[1.1fr_0.9fr]' : ''} gap-10 lg:gap-14 items-center ${hasImage ? 'max-w-7xl' : 'max-w-4xl'} mx-auto animate-fade-in-up`}>
          <div className={`text-center ${hasImage ? 'lg:text-left' : ''}`}>
          <div className={`flex flex-wrap items-center justify-center ${hasImage ? 'lg:justify-start' : ''} gap-2.5 mb-6`}>
              {[custom.hero_stat_1, custom.hero_stat_2, custom.hero_stat_3].filter(Boolean).map((item: string, index: number) => (
                <span key={item} className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-sm px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-slate-700">
                  <span className={`w-2 h-2 rounded-full ${index === 0 ? 'bg-emerald-500' : index === 1 ? 'bg-blue-500' : 'bg-violet-500'}`} />
                  {item}
                </span>
              ))}
          </div>

          <div className="inline-flex items-center gap-2 text-indigo-700 bg-indigo-50 border border-indigo-100 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-5">
              <Sparkles className="w-4 h-4" />
              {badgeText || ''}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-extrabold text-slate-900 leading-[1.08] tracking-tight text-balance">
              {title || ''}
          </h1>
          <p className={`mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl ${hasImage ? 'mx-auto lg:mx-0' : 'mx-auto'} font-medium`}>
              {description || ''}
          </p>

          <div className={`mt-8 flex flex-col sm:flex-row gap-3 justify-center ${hasImage ? 'lg:justify-start' : ''}`}>
              <a
                href="/tutors"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/tutors');
                }}
                className="inline-flex items-center justify-center gap-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5"
              >
                {custom.hero_btn_find_tutor || ''}
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={settings?.custom_texts?.footer_wa_link || ''}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white border border-slate-300 hover:border-emerald-400 hover:text-emerald-700 text-slate-800 font-bold px-7 py-3.5 rounded-xl shadow-sm transition-all hover:-translate-y-0.5"
              >
                {custom.hero_btn_secondary || ''}
              </a>
            </div>
          </div>

          {imageUrl && (
            <div className="relative max-w-xl w-full mx-auto">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-200 via-sky-100 to-emerald-100 blur-xl opacity-80" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white shadow-2xl shadow-indigo-900/15 bg-gradient-to-br from-indigo-100 via-white to-emerald-50">
                <img
                  src={imageUrl}
                  alt={settings?.brand_name || ''}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/30 bg-white/90 p-4 shadow-lg backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <ShieldCheck className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-slate-900">{custom.hero_stat_verified || ''}</p>
                      <p className="mt-0.5 text-xs font-medium text-slate-600">{custom.hero_category_subheading || ''}</p>
                    </div>
                  </div>
                  <span className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md">
                    <Sparkles className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 sm:mt-16">
          <div className="text-center mb-6">
              <p className="text-sm font-extrabold text-slate-800">{custom.hero_category_heading || ''}</p>
              <p className="mt-1 text-xs text-slate-500">{custom.hero_category_subheading || ''}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {categoryCards.map((card) => (
                <a key={card.title} href="/tutors" onClick={(e) => { e.preventDefault(); navigate('/tutors'); }} className="group bg-white border border-slate-200 rounded-2xl p-5 text-left hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 transition-all">
                  <div className={`w-11 h-11 rounded-xl ${card.tone} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
                    <card.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{card.description}</p>
                </a>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
