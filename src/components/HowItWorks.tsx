import { howItWorksSteps } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';
import type { SiteSettings } from '@/types/cms';

type HowItWorksProps = {
  settings?: SiteSettings | null;
  title?: string;
  subtitle?: string;
};

export default function HowItWorks({ settings, title, subtitle }: HowItWorksProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200/80 relative overflow-hidden">
      <div className="container-max relative z-10">
        {/* Section Heading */}
        <div ref={ref} className={`max-w-3xl mx-auto text-center mb-14 reveal ${visible ? 'visible' : ''}`}>
          <span className="inline-block text-xs sm:text-sm font-bold text-indigo-700 uppercase tracking-wider bg-indigo-50 border border-indigo-200/80 px-3.5 py-1 rounded-full mb-3">
            {settings?.custom_texts?.how_it_works_badge || ''}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            {title || ''}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
            {subtitle || ''}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorksSteps.map((step, i) => {
            const title = settings?.custom_texts?.[`step_${i + 1}_title`] || '';
            const description = settings?.custom_texts?.[`step_${i + 1}_desc`] || '';
            const imageUrl = settings?.custom_texts?.[`step_${i + 1}_image_url`] || '';
            return <div
              key={`step-${step + 1}`}
              className="relative group bg-white border border-slate-200 hover:border-indigo-300 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-1 h-full flex flex-col justify-between"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(24px)',
                transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.12}s`,
              }}
            >
              <div>
                {/* Image */}
                {imageUrl && (
                  <div className="relative w-full h-36 rounded-lg overflow-hidden mb-5 border border-slate-200/80">
                    <img
                      src={imageUrl}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 bg-indigo-600 text-white font-extrabold text-xs px-2.5 py-1 rounded-md shadow">
                      {settings?.custom_texts?.how_it_works_step_prefix || ''} {String(i + 1).padStart(2, '0')}
                    </div>
                  </div>
                )}

                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  {title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  {description}
                </p>
              </div>
            </div>;
          })}
        </div>
      </div>
    </section>
  );
}
