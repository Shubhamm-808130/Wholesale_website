import { ArrowRight, Flame, PackageCheck, RotateCcw, Sparkles, Wheat } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { InView } from './motion-primitives/InView';

const STEP_ICONS = [Wheat, Flame, Sparkles, PackageCheck];

function ProcessStageVisual({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    // Stage 1: Raw Desi Chana Grains
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
        <svg viewBox="0 0 280 220" className="h-52 w-full max-w-[280px]" aria-hidden="true">
          {/* Brass Bowl */}
          <path
            d="M45 125 C45 178, 235 178, 235 125 Z"
            fill="#C98A2C"
            stroke="#8C5812"
            strokeWidth="3"
          />
          <ellipse cx="140" cy="125" rx="95" ry="22" fill="#E3AD4D" stroke="#8C5812" strokeWidth="3" />
          {/* Raw Desi Chana Grains Mound */}
          {[
            [95, 118], [112, 112], [130, 108], [148, 109], [166, 113], [184, 118],
            [105, 124], [123, 120], [141, 119], [159, 121], [176, 125],
            [115, 130], [134, 129], [152, 130], [169, 131],
            [125, 100], [142, 98], [158, 102],
          ].map(([cx, cy], i) => (
            <motion.ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="10"
              ry="7.5"
              fill={i % 2 === 0 ? '#A66A28' : '#8C5219'}
              stroke="#5A330E"
              strokeWidth="1.2"
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.025, duration: 0.35 }}
            />
          ))}
          {/* Scattered Raw Chana on Table */}
          {[[58, 182], [78, 192], [205, 188], [224, 178]].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="8" ry="6" fill="#9E6222" stroke="#5A330E" strokeWidth="1" />
          ))}
        </svg>
      </div>
    );
  }

  if (stepIndex === 1) {
    // Stage 2: Traditional Slow Roasting
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
        <svg viewBox="0 0 280 220" className="h-52 w-full max-w-[280px]" aria-hidden="true">
          {/* Warm Heat Glow */}
          <ellipse cx="140" cy="184" rx="75" ry="16" fill="#C2591B" opacity="0.25" />
          {/* Flames */}
          {[100, 125, 150, 175].map((x, idx) => (
            <motion.path
              key={x}
              d={`M${x} 188 Q${x - 8} 166 ${x} 152 Q${x + 8} 166 ${x} 188 Z`}
              fill={idx % 2 === 0 ? '#C2591B' : '#F7D070'}
              animate={{ scaleY: [1, 1.15, 0.95, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ repeat: Infinity, duration: 1.2 + idx * 0.15 }}
              style={{ transformOrigin: `${x}px 188px` }}
            />
          ))}
          {/* Iron Roasting Kadhai */}
          <path d="M48 112 C48 164, 232 164, 232 112 Z" fill="#261710" />
          <ellipse cx="140" cy="112" rx="92" ry="20" fill="#5A4032" stroke="#261710" strokeWidth="3" />
          {/* Golden Roasted Chana */}
          {[
            [102, 108], [120, 103], [140, 102], [160, 104], [178, 109],
            [112, 115], [131, 113], [150, 114], [168, 116],
          ].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="9.5" ry="7" fill="#D99B26" stroke="#7A4912" strokeWidth="1.2" />
          ))}
          {/* Aroma Waves */}
          {[105, 140, 175].map((x, idx) => (
            <motion.path
              key={x}
              d={`M${x} 82 Q${x - 10} 66 ${x} 52 Q${x + 10} 38 ${x} 24`}
              fill="none"
              stroke="#C2591B"
              strokeWidth="2.5"
              strokeLinecap="round"
              animate={{ y: [-2, -10, -2], opacity: [0.3, 0.8, 0.3] }}
              transition={{ repeat: Infinity, duration: 2, delay: idx * 0.3 }}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (stepIndex === 2) {
    // Stage 3: Hygienic Fine Chakki Grinding
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
        <svg viewBox="0 0 280 220" className="h-52 w-full max-w-[280px]" aria-hidden="true">
          {/* Stone Chakki Base & Upper Wheel */}
          <ellipse cx="140" cy="146" rx="88" ry="26" fill="#C8B29B" stroke="#5A4032" strokeWidth="3" />
          <motion.g
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
            style={{ transformOrigin: '140px 118px' }}
          >
            <ellipse cx="140" cy="118" rx="76" ry="22" fill="#DFC9AE" stroke="#5A4032" strokeWidth="3" />
            <circle cx="140" cy="118" r="14" fill="#A66A28" stroke="#5A4032" strokeWidth="2" />
            <rect x="194" y="96" width="8" height="22" rx="4" fill="#5A4032" />
          </motion.g>
          {/* Golden Sattu Flour Mound */}
          <motion.path
            d="M72 192 Q140 156 208 192 Z"
            fill="#E7BE67"
            stroke="#C28B2C"
            strokeWidth="2"
            initial={{ scaleY: 0.85, opacity: 0.7 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ transformOrigin: '140px 192px' }}
          />
        </svg>
      </div>
    );
  }

  // Stage 4: Final Sealed Mamta Brand Chana Sattu Pack
  return (
    <motion.div
      initial={{ scale: 0.9, y: 12, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-full w-full items-center justify-center p-4"
    >
      <img
        src="images/packets/chana-sattu.png"
        alt="KT Food's Mamta Brand Chana Sattu"
        className="h-56 w-auto object-contain drop-shadow-[0_18px_28px_rgba(38,23,16,0.35)]"
      />
    </motion.div>
  );
}

export function MakingProcessSection() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const steps = t.makingProcess.steps;
  const currentStep = steps[activeStep];
  const isLast = activeStep === steps.length - 1;

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % steps.length);
  };

  return (
    <section id="making-process" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <InView className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#F4E3CC] px-3.5 py-1 text-xs font-bold tracking-wide text-[#C2591B]">
            {t.makingProcess.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-[#261710] sm:text-5xl">
            {t.makingProcess.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A4032] sm:text-base">
            {t.makingProcess.subtitle}
          </p>
        </InView>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Visual Stage */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#E5CFB4] bg-gradient-to-br from-[#FFF9F0] via-[#F6E8D5] to-[#EDD5B8] p-6 shadow-lg sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#261710] px-3 py-1 text-xs font-bold text-white">
                  {t.makingProcess.stepLabel} {currentStep.num} / 04
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#C2591B] shadow-xs">
                  {currentStep.badge}
                </span>
              </div>

              <div className="mt-4 flex h-64 items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="h-full w-full"
                  >
                    <ProcessStageVisual stepIndex={activeStep} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#DFC9AE] pt-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#261710]">
                    {currentStep.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A4032] sm:text-sm">
                    {currentStep.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#C2591B] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#A64812] cursor-pointer"
                >
                  {isLast ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{t.makingProcess.replay}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.makingProcess.nextStep}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Interactive 4-Step Flow */}
          <div className="space-y-3.5 lg:col-span-6">
            {steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer sm:p-5 ${
                    isActive
                      ? 'border-[#C2591B] bg-white shadow-md shadow-[#7D411A]/10'
                      : 'border-[#E5CFB4] bg-white/60 hover:border-[#C2591B]/50 hover:bg-white'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isActive ? 'bg-[#C2591B] text-white' : 'bg-[#F4E3CC] text-[#C2591B]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#C2591B]">
                        {t.makingProcess.stepLabel} {step.num}
                      </span>
                      <span className="text-xs font-semibold text-[#5A4032]">{step.badge}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#261710]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5A4032] sm:text-sm">
                      {step.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
