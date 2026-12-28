import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { MamtaBrandBadge } from './MamtaBrandBadge';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const { lang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: '#products', label: t.nav.products },
    { id: '#why-us', label: t.nav.whyUs },
    { id: '#about', label: t.nav.about },
    { id: '#faq', label: t.nav.faq },
    { id: '#contact', label: t.nav.contact },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#E8D9C5]/80 bg-[#FBF7F0]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo + Tagline */}
        <button
          type="button"
          onClick={() => onNavigate('#top')}
          className="flex items-center gap-3 text-left focus:outline-none cursor-pointer"
        >
          <MamtaBrandBadge size="md" className="h-11 sm:h-12 w-auto shrink-0" />
          <div className="hidden h-8 w-px bg-[#DFC9AE] sm:block" />
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5CFB4] bg-white p-0.5 shadow-sm">
              <img
                src="images/panchruchi-logo.jpg"
                alt="Brand Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="text-xs font-bold tracking-wide text-[#C2591B] sm:text-sm">
              जहाँ स्वाद, वहीं याद
            </div>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="text-sm font-semibold text-[#5A4032] transition-colors hover:text-[#C2591B] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls: Language Toggle + Call CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch Language"
            className="flex items-center gap-1.5 rounded-full border border-[#D8C2A8] bg-white px-3.5 py-2 text-xs font-bold text-[#261710] shadow-xs transition hover:border-[#C2591B] hover:bg-[#FFF6EC] cursor-pointer"
          >
            <span className={lang === 'en' ? 'text-[#C2591B]' : 'text-[#5A4032]'}>EN</span>
            <span className="text-[#5A4032]">/</span>
            <span className={lang === 'hi' ? 'text-[#C2591B]' : 'text-[#5A4032]'}>हिं</span>
          </button>

          <a
            href={SITE_CONFIG.phoneHref}
            className="hidden items-center gap-1.5 rounded-full bg-[#C2591B] px-5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#A64812] sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{t.nav.callNow}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2D0BA] bg-white text-[#261710] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#E8D9C5] bg-[#FBF7F0] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-[#261710] hover:bg-[#F3E7D8]"
                >
                  {item.label}
                </button>
              ))}
              <a
                href={SITE_CONFIG.phoneHref}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#C2591B] px-4 py-2.5 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4" />
                <span>
                  {t.nav.callNow}: {SITE_CONFIG.phoneDisplay}
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
