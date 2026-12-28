import { CheckCircle2, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { InView } from './motion-primitives/InView';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Visual Collage */}
        <InView className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-3xl border border-[#E5CFB4] bg-white p-1.5 shadow-md">
                <img
                  src="images/chana-sattu.jpg"
                  alt="Mamta Brand Chana Sattu"
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-3xl border border-[#E5CFB4] bg-white p-1.5 shadow-md">
                <img
                  src="images/haldi-powder.jpg"
                  alt="Panchruchi Haldi Powder"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
            <div className="mt-8 space-y-4">
              <div className="overflow-hidden rounded-3xl border border-[#E5CFB4] bg-white p-1.5 shadow-md">
                <img
                  src="images/multigrain-atta.jpg"
                  alt="Panchruchi Multigrain Atta"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-3xl border border-[#E5CFB4] bg-white p-1.5 shadow-md">
                <img
                  src="images/all-in-one-masala.jpg"
                  alt="Panchruchi All In One Masala"
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </InView>

        {/* Right Editorial Content */}
        <InView className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E3CC] px-3.5 py-1 text-xs font-bold tracking-wide text-[#C2591B]">
            <MapPin className="h-3.5 w-3.5" />
            {t.about.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-[#261710] sm:text-5xl">
            {t.about.title}
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#5A4032] sm:text-base">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p className="font-medium text-[#261710]">{t.about.p3}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {t.about.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E5CFB4] bg-white p-4 shadow-xs"
              >
                <CheckCircle2 className="h-5 w-5 text-[#C2591B]" />
                <div className="mt-2 text-xs font-semibold text-[#5A4032]">
                  {item.label}
                </div>
                <div className="mt-0.5 text-sm font-bold text-[#261710]">{item.value}</div>
              </div>
            ))}
          </div>
        </InView>
      </div>
    </section>
  );
}
