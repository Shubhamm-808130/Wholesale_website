import { ArrowRight, MessageCircle, PackageCheck, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS } from '../data/products';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { MamtaBrandBadge } from './MamtaBrandBadge';
import { TextEffect } from './motion-primitives/TextEffect';

interface HeroProps {
  onExploreClick: () => void;
}

interface TokriSlot {
  id: string;
  className: string;
  dropY: string;
  dropDelay: number;
  dropDuration: number;
  dropRotate: number;
}

// Organic arrangement inside the bamboo tokri with smooth, even, individual drop timing:
const TOKRI_SLOTS: TokriSlot[] = [
  {
    id: 'vermicelli-pasta-red',
    className:
      'z-10 bottom-[160px] sm:bottom-[205px] left-1/2 -translate-x-[56%] -rotate-6 h-[130px] w-[104px] sm:h-[172px] sm:w-[134px]',
    dropY: '-90vh',
    dropDelay: 0.1,
    dropDuration: 1.35,
    dropRotate: -10,
  },
  {
    id: 'haldi-powder',
    className:
      'z-15 bottom-[136px] sm:bottom-[172px] left-1/2 -translate-x-[152px] sm:-translate-x-[196px] -rotate-[7deg] h-[135px] w-[105px] sm:h-[178px] sm:w-[136px]',
    dropY: '-90vh',
    dropDelay: 0.25,
    dropDuration: 1.38,
    dropRotate: -8,
  },
  {
    id: 'soya-chunks',
    className:
      'z-15 bottom-[144px] sm:bottom-[184px] left-1/2 translate-x-[42px] sm:translate-x-[58px] rotate-[7deg] h-[135px] w-[105px] sm:h-[178px] sm:w-[136px]',
    dropY: '-90vh',
    dropDelay: 0.4,
    dropDuration: 1.35,
    dropRotate: 9,
  },
  {
    id: 'aata-vermicelli',
    className:
      'z-20 bottom-[98px] sm:bottom-[122px] left-1/2 -translate-x-[205px] sm:-translate-x-[265px] -rotate-[9deg] hidden sm:block h-[130px] w-[96px] sm:h-[166px] sm:w-[122px]',
    dropY: '-90vh',
    dropDelay: 0.55,
    dropDuration: 1.4,
    dropRotate: -11,
  },
  {
    id: 'all-in-one-masala',
    className:
      'z-20 bottom-[95px] sm:bottom-[118px] left-1/2 translate-x-[110px] sm:translate-x-[144px] rotate-[9deg] hidden sm:block h-[130px] w-[96px] sm:h-[166px] sm:w-[122px]',
    dropY: '-90vh',
    dropDelay: 0.7,
    dropDuration: 1.38,
    dropRotate: 11,
  },
  {
    id: 'multigrain-atta',
    className:
      'z-25 bottom-[64px] sm:bottom-[82px] left-1/2 -translate-x-[158px] sm:-translate-x-[206px] -rotate-[5deg] h-[152px] w-[116px] sm:h-[200px] sm:w-[150px]',
    dropY: '-90vh',
    dropDelay: 0.85,
    dropDuration: 1.35,
    dropRotate: -7,
  },
  {
    id: 'suji-pasta',
    className:
      'z-25 bottom-[66px] sm:bottom-[84px] left-1/2 translate-x-[44px] sm:translate-x-[58px] rotate-[5deg] h-[152px] w-[116px] sm:h-[200px] sm:w-[150px]',
    dropY: '-90vh',
    dropDelay: 1.0,
    dropDuration: 1.38,
    dropRotate: 7,
  },
  {
    id: 'chana-sattu',
    className:
      'z-30 bottom-[52px] sm:bottom-[68px] left-1/2 -translate-x-1/2 rotate-[1deg] h-[212px] w-[170px] sm:h-[275px] sm:w-[218px]',
    dropY: '-92vh',
    dropDelay: 1.15,
    dropDuration: 1.42,
    dropRotate: 5,
  },
];

export function Hero({ onExploreClick }: HeroProps) {
  const { lang, t } = useLanguage();
  const featuredProduct = PRODUCTS[0]; // Chana Sattu

  const generalWaUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? `नमस्ते ${SITE_CONFIG.companyName}, मुझे थोक (Wholesale/Bulk) रेट लिस्ट चाहिए।`
      : `Hello ${SITE_CONFIG.companyName}, I would like to request your wholesale/bulk rate list.`
  );

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#EED9BF] pt-24 pb-14 lg:pt-28 lg:pb-16"
    >
      {/* Full-Section Warm Sunlit Studio Background (Preloaded & Eager) */}
      <img
        src={featuredProduct.image}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover object-center blur-[7px] brightness-95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FBF7F0]/95 via-[#FBF7F0]/80 to-[#2B170B]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241208]/45 via-transparent to-[#FBF7F0]/40"
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* LEFT SIDE: Big Bold Brand Name + Wholesale Pitch + Tactile Clickable CTAs */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D99B26]/50 bg-[#FFF8EB]/95 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#C2591B] shadow-xs"
          >
            <PackageCheck className="h-3.5 w-3.5 text-[#C2591B]" />
            <span>{t.hero.wholesaleBadge}</span>
          </motion.div>

          <div className="mt-5">
            <div className="mb-3 flex flex-wrap items-center gap-3.5">
              <MamtaBrandBadge size="lg" />
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#E5CFB4] bg-white/95 px-3.5 py-2 shadow-xs">
                <img
                  src="images/panchruchi-logo.jpg"
                  alt="Brand Logo"
                  className="h-11 w-11 rounded-lg object-contain"
                />
                <div className="text-xs font-bold tracking-wide text-[#C2591B] sm:text-sm">
                  जहाँ स्वाद, वहीं याद
                </div>
              </div>
            </div>

            <TextEffect
              as="h1"
              per="word"
              className="font-display text-4xl font-extrabold tracking-tight text-[#261710] sm:text-5xl"
            >
              {lang === 'hi' ? 'केटी फूड्स ममता ब्रांड' : "KT Food's Mamta Brand"}
            </TextEffect>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 font-display text-lg font-semibold text-[#261710] sm:text-xl"
          >
            {t.hero.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-3 max-w-xl text-sm leading-relaxed text-[#5A4032] sm:text-base"
          >
            {t.hero.description}
          </motion.p>

          {/* Primary CTAs — Tactile Click/Tap Feel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95, y: 2 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#1F7A4D] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1F7A4D]/25 transition-colors hover:bg-[#196640] cursor-pointer select-none"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.hero.ctaWhatsapp}</span>
            </motion.a>

            <motion.a
              href={SITE_CONFIG.phoneHref}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95, y: 2 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#C2591B] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#C2591B]/25 transition-colors hover:bg-[#AE4E15] cursor-pointer select-none"
            >
              <Phone className="h-4 w-4" />
              <span>{t.hero.ctaCall}</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={onExploreClick}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C2A8] bg-white px-5 py-3.5 text-sm font-bold text-[#261710] shadow-xs transition hover:border-[#C2591B] cursor-pointer"
            >
              <span>{t.hero.ctaExplore}</span>
              <ArrowRight className="h-4 w-4 text-[#C2591B]" />
            </motion.button>
          </motion.div>

          {/* Wholesale Trust Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-[#D8C2A8] pt-5"
          >
            <div>
              <div className="font-display text-2xl font-bold text-[#C2591B] sm:text-4xl">
                {t.hero.stat1Value}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-[#5A4032]">{t.hero.stat1Label}</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-[#C2591B] sm:text-4xl">
                {t.hero.stat2Value}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-[#5A4032]">{t.hero.stat2Label}</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-[#C2591B] sm:text-4xl">
                {t.hero.stat3Value}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-[#5A4032]">{t.hero.stat3Label}</div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT SIDE: Static Bamboo Tokri Holding All 8 Full PNG Products (Lowered, Uncropped, Smooth Slow Drop) */}
        <div className="lg:col-span-7 lg:flex lg:justify-end lg:self-end">
          <div className="relative flex w-full max-w-[700px] flex-col items-center lg:translate-x-6 lg:translate-y-8 xl:translate-x-10 xl:translate-y-10">
            <div className="relative flex h-[380px] w-full items-end justify-center sm:h-[490px]">
              {/* Grounded Ambient & Contact Shadows Under the Bamboo Tokri */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 left-1/2 z-0 h-12 w-[78%] max-w-[540px] -translate-x-1/2 rounded-[100%] bg-[#261206]/45 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-1/2 z-0 h-5 w-[56%] max-w-[390px] -translate-x-1/2 rounded-[100%] bg-[#160A03]/65 blur-md"
              />

              {/* Woven Bamboo Tokri — Gentle Vertical Up-Down Bounce as Packets Drop In */}
              <motion.img
                src="images/bamboo-tokri.png"
                alt="Handcrafted Bamboo Tokri"
                initial={{ y: 0 }}
                animate={{
                  y: [0, 10, -3, 6, -2, 2, 0],
                }}
                transition={{
                  duration: 1.65,
                  delay: 1.25,
                  times: [0, 0.22, 0.42, 0.62, 0.78, 0.9, 1],
                  ease: 'easeInOut',
                }}
                className="pointer-events-none relative z-0 w-full max-w-[700px] select-none object-contain drop-shadow-[0_18px_28px_rgba(18,8,2,0.45)]"
              />

              {/* Full PNG Products — Independent Freefall into the Basket */}
              {TOKRI_SLOTS.map((slot) => {
                const product = PRODUCTS.find((p) => p.id === slot.id);
                if (!product) return null;

                return (
                  <motion.div
                    key={product.id}
                    initial={{ y: slot.dropY, rotate: slot.dropRotate, opacity: 1 }}
                    animate={{ y: 0, rotate: 0, opacity: 1 }}
                    transition={{
                      duration: slot.dropDuration,
                      ease: [0.25, 0.8, 0.25, 1],
                      delay: slot.dropDelay,
                    }}
                    className={`pointer-events-none absolute origin-bottom select-none bg-transparent ${slot.className}`}
                  >
                    <img
                      src={product.packetImage}
                      alt={lang === 'hi' ? product.nameHi : product.nameEn}
                      className="h-full w-full object-contain drop-shadow-[0_12px_16px_rgba(18,8,2,0.5)]"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
