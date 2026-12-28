import { MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import type { LegalDocType } from './LegalModal';
import { MamtaBrandBadge } from './MamtaBrandBadge';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-[#3B2519] bg-[#261710] text-[#E5D3BC]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        {/* Brand Info */}
        <div className="md:col-span-5">
          <div className="flex flex-wrap items-center gap-3.5">
            <MamtaBrandBadge size="md" className="h-12 w-auto" />
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#4A3225] bg-white p-0.5">
                <img
                  src="images/panchruchi-logo.jpg"
                  alt="Brand Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-sm font-bold tracking-wide text-[#F7D070]">
                जहाँ स्वाद, वहीं याद
              </div>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E5D3BC]">
            {t.footer.desc}
          </p>
          <div className="mt-5 space-y-2 text-xs text-[#E5D3BC]">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#F7D070]" />
              <span>{lang === 'hi' ? SITE_CONFIG.locationHi : SITE_CONFIG.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#F7D070]" />
              <a href={SITE_CONFIG.phoneHref} className="hover:text-white">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3">
          <h4 className="text-xs font-bold tracking-wide text-[#F7D070]">
            {t.footer.quickLinks}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { id: '#products', label: t.nav.products },
              { id: '#why-us', label: t.nav.whyUs },
              { id: '#about', label: t.nav.about },
              { id: '#faq', label: t.nav.faq },
              { id: '#contact', label: t.nav.contact },
            ].map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-[#E5D3BC] transition hover:text-white cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Policies & Terms */}
        <div className="md:col-span-4">
          <h4 className="text-xs font-bold tracking-wide text-[#F7D070]">
            {t.footer.policies}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="text-[#E5D3BC] transition hover:text-white cursor-pointer"
              >
                {t.footer.privacy}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal('orderReturn')}
                className="text-[#E5D3BC] transition hover:text-white cursor-pointer"
              >
                {t.footer.orderReturn}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="text-[#E5D3BC] transition hover:text-white cursor-pointer"
              >
                {t.footer.terms}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#3B2519] py-5 text-center text-xs text-[#E5D3BC]">
        © {new Date().getFullYear()} {SITE_CONFIG.companyName} ({SITE_CONFIG.brandName}).{' '}
        {t.footer.rights}
      </div>
    </footer>
  );
}
