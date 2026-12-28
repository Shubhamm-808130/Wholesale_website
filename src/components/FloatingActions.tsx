import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { Magnetic } from './motion-primitives/Magnetic';

interface FloatingActionsProps {
  onScrollTop: () => void;
}

function WhatsAppLogo({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3C8.82 3 3 8.82 3 16c0 2.45.68 4.74 1.86 6.7L3.1 28.9l6.36-1.67A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Zm0 23.62c-2.16 0-4.18-.65-5.86-1.76l-.42-.26-3.77.99 1.01-3.68-.28-.44A10.56 10.56 0 0 1 5.38 16C5.38 10.14 10.14 5.38 16 5.38S26.62 10.14 26.62 16 21.86 26.62 16 26.62Zm5.82-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.44 5.45 4.82.76.33 1.35.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FloatingActions({ onScrollTop }: FloatingActionsProps) {
  const { lang, t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? `नमस्ते ${SITE_CONFIG.companyName}, मुझे थोक ऑर्डर (Wholesale Inquiry) के लिए बात करनी है।`
      : `Hello ${SITE_CONFIG.companyName}, I would like to make a wholesale bulk inquiry.`
  );

  return (
    <>
      {/* LEFT SIDE: Floating WhatsApp Button (Real Logo + Diagonal Arrow, no "Wholesale") */}
      <div className="fixed bottom-6 left-5 z-40">
        <Magnetic intensity={0.25}>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="group flex items-center gap-2 rounded-full bg-[#1F7A4D] px-4 py-3 text-white shadow-xl shadow-[#1F7A4D]/35 transition hover:bg-[#17613C]"
          >
            <span className="relative flex h-6 w-6 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/35" />
              <WhatsAppLogo className="relative h-6 w-6 text-white" />
            </span>
            <span className="text-xs font-extrabold tracking-wide">WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Magnetic>
      </div>

      {/* RIGHT SIDE: Direct Scroll-to-Top Arrow Button */}
      <AnimatePresence>
        {showTop && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.85 }}
            transition={{ duration: 0.25 }}
            className="fixed right-5 bottom-6 z-40"
          >
            <Magnetic intensity={0.25}>
              <button
                type="button"
                onClick={onScrollTop}
                title={t.floating.topTip}
                aria-label={t.floating.topTip}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D8C2A8] bg-[#261710] text-white shadow-lg shadow-[#261710]/25 transition hover:bg-[#C2591B] cursor-pointer"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
