import { Search, Star, Users, ShieldCheck, ArrowRight, Sparkles, GraduationCap, MonitorPlay, BookOpenCheck } from 'lucide-react';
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
  const categoryCards = [
    {
      icon: GraduationCap,
      title: custom.hero_category_1_title || 'স্কুল ও কলেজ',
      description: custom.hero_category_1_desc || 'প্রতিটি শ্রেণির জন্য অভিজ্ঞ ও যাচাইকৃত টিউটর',
      tone: 'bg-indigo-50 text-indigo-600',
    },
    {
      icon: MonitorPlay,
      title: custom.hero_category_2_title || 'অনলাইন টিউশন',
      description: custom.hero_category_2_desc || 'যেকোনো জায়গা থেকে লাইভ অনলাইন ক্লাস',
      tone: 'bg-sky-50 text-sky-600',
    },
    {
      icon: Search,
      title: custom.hero_category_3_title || 'সাবজেক্ট সার্চ',
      description: custom.hero_category_3_desc || 'বিষয় ও এলাকা অনুযায়ী পছন্দের টিউটর',
      tone: 'bg-violet-50 text-violet-600',
    },
    {
      icon: BookOpenCheck,
      title: custom.hero_category_4_title || 'ভর্তি প্রস্তুতি',
      description: custom.hero_category_4_desc || 'বিশ্ববিদ্যালয় ও ভর্তি পরীক্ষার দায়িত্বশীল সহায়তা',
      tone: 'bg-emerald-50 text-emerald-600',
    },
  ];

  return (
    <section id="home" className="relative pt-28 pb-10 lg:pt-36 lg:pb-14 overflow-hidden bg-white border-b border-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.12),transparent_38%)] pointer-events-none" />
      <div className="container-max relative z-10">
        <div className="max-w-5xl mx-auto text-center animate-fade-in-up">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
              {[custom.hero_stat_1 || '১০০+ নিবন্ধিত টিউটর', custom.hero_stat_2 || '১০০% কমিশন-মুক্ত', custom.hero_stat_3 || 'যাচাইকৃত টিউটর প্যানেল'].map((item: string, index: number) => (
                <span key={item} className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-sm px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-slate-700">
                  <span className={`w-2 h-2 rounded-full ${index === 0 ? 'bg-emerald-500' : index === 1 ? 'bg-blue-500' : 'bg-violet-500'}`} />
                  {item}
                </span>
              ))}
          </div>

          <div className="inline-flex items-center gap-2 text-indigo-700 bg-indigo-50 border border-indigo-100 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-5">
              <Sparkles className="w-4 h-4" />
              {badgeText || 'শিক্ষা ও টিউশন সেবা'}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-extrabold text-slate-900 leading-[1.08] tracking-tight text-balance">
              {title || 'দেশসেরা টিউটর প্যানেলের সাথে আপনার পড়াশোনা এগিয়ে নিন'}
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto font-medium">
              {description || 'অভিজ্ঞ ও বিশ্বস্ত টিউটরদের কাছ থেকে আপনার প্রয়োজন অনুযায়ী অনলাইন ও অফলাইন সাপোর্ট নিন। কোনো মাধ্যম বা লুকানো ফি ছাড়াই সরাসরি যোগাযোগ।'}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/tutors"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/tutors');
                }}
                className="inline-flex items-center justify-center gap-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5"
              >
                {custom.hero_btn_find_tutor || 'টিউটর খুঁজুন'}
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={settings?.custom_texts?.footer_wa_link || "https://wa.me/8801318126412"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white border border-slate-300 hover:border-emerald-400 hover:text-emerald-700 text-slate-800 font-bold px-7 py-3.5 rounded-xl shadow-sm transition-all hover:-translate-y-0.5"
              >
                {custom.hero_btn_secondary || 'শিক্ষক খুঁজছেন'}
              </a>
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <div className="text-center mb-6">
              <p className="text-sm font-extrabold text-slate-800">{custom.hero_category_heading || 'আপনার প্রয়োজনের সঠিক সেবা বেছে নিন'}</p>
              <p className="mt-1 text-xs text-slate-500">{custom.hero_category_subheading || 'দেশসেরা টিউটর প্যানেলের সাথে আমরা আপনার পাশে আছি'}</p>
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
