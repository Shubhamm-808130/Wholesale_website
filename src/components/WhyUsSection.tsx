import { Award, Factory, Layers, ShieldCheck, Truck, Wallet } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedGroup } from './motion-primitives/AnimatedGroup';
import { InView } from './motion-primitives/InView';

const ICONS = [Factory, Wallet, ShieldCheck, Layers, Truck, Award];

export function WhyUsSection() {
  const { t } = useLanguage();

  return (
    <section id="why-us" className="bg-[#F4EBE1]/75 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <InView className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold tracking-wide text-[#C2591B] shadow-xs">
            {t.whyUs.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-[#261710] sm:text-5xl">
            {t.whyUs.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A4032] sm:text-base">
            {t.whyUs.subtitle}
          </p>
        </InView>

        <AnimatedGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.whyUs.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={idx}
                className="flex h-full flex-col rounded-3xl border border-[#E5D3BC] bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#C2591B]/50 hover:shadow-lg hover:shadow-[#7D411A]/8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF3DF] to-[#F7DEC0] text-[#C2591B]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#261710]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A4032]">{item.desc}</p>
              </div>
            );
          })}
        </AnimatedGroup>
      </div>
    </section>
  );
}
