import { Clock, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS } from '../data/products';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { InView } from './motion-primitives/InView';

export function ContactSection() {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0].nameEn);
  const [qty, setQty] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg =
      lang === 'hi'
        ? `नमस्ते ${SITE_CONFIG.companyName},\nमैं थोक (Wholesale/Bulk) ऑर्डर की जानकारी चाहता हूँ:\n• नाम/दुकान: ${name || '-'}\n• शहर/जिला: ${city || '-'}\n• उत्पाद: ${selectedProduct}\n• अनुमानित मात्रा: ${qty || '-'}`
        : `Hello ${SITE_CONFIG.companyName},\nI have a wholesale/bulk inquiry:\n• Name / Shop: ${name || '-'}\n• City / District: ${city || '-'}\n• Product: ${selectedProduct}\n• Approx. Quantity: ${qty || '-'}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const quickWaUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? `नमस्ते ${SITE_CONFIG.companyName}, कृपया मुझे आज की थोक रेट लिस्ट भेजें।`
      : `Hello ${SITE_CONFIG.companyName}, please share today's wholesale rate list.`
  );

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <InView className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#F4E3CC] px-3.5 py-1 text-xs font-bold tracking-wide text-[#C2591B]">
            {t.contact.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-[#261710] sm:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A4032] sm:text-base">
            {t.contact.subtitle}
          </p>
        </InView>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-start gap-4 rounded-3xl border border-[#E5CFB4] bg-white p-6 shadow-xs transition hover:border-[#C2591B] hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#C2591B] text-white">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-[#261710]">
                  {t.contact.callTitle}
                </div>
                <div className="mt-0.5 text-xs text-[#5A4032]">{t.contact.callSub}</div>
                <div className="mt-2 text-base font-extrabold text-[#C2591B]">
                  {SITE_CONFIG.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-3xl border border-[#C6E6D3] bg-[#F2FBF5] p-6 shadow-xs transition hover:border-[#1F7A4D] hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F7A4D] text-white">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-[#261710]">
                  {t.contact.waTitle}
                </div>
                <div className="mt-0.5 text-xs text-[#5A4032]">{t.contact.waSub}</div>
                <div className="mt-2 text-sm font-extrabold text-[#1F7A4D]">
                  WhatsApp: {SITE_CONFIG.phoneDisplay} →
                </div>
              </div>
            </a>

            <div className="rounded-3xl border border-[#E5CFB4] bg-white p-6 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3DF] text-[#C2591B]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-[#261710]">
                    {t.contact.addrTitle}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#5A4032]">
                    {lang === 'hi' ? SITE_CONFIG.companyNameHi : SITE_CONFIG.companyName}
                  </div>
                  <div className="mt-0.5 text-xs text-[#5A4032]">
                    {lang === 'hi' ? SITE_CONFIG.locationHi : SITE_CONFIG.location}
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#5A4032]">
                    <Clock className="h-3.5 w-3.5 text-[#C2591B]" />
                    <span>
                      {lang === 'hi' ? SITE_CONFIG.businessHoursHi : SITE_CONFIG.businessHoursEn}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Quick Wholesale Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#E5CFB4] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-2xl font-bold text-[#261710]">
              {t.contact.formTitle}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#5A4032]">
                  {t.contact.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePh}
                  className="w-full rounded-xl border border-[#DFC9AE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#261710] outline-none transition focus:border-[#C2591B] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#5A4032]">
                  {t.contact.cityLabel}
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t.contact.cityPh}
                  className="w-full rounded-xl border border-[#DFC9AE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#261710] outline-none transition focus:border-[#C2591B] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#5A4032]">
                  {t.contact.productLabel}
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full rounded-xl border border-[#DFC9AE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#261710] outline-none transition focus:border-[#C2591B] focus:bg-white"
                >
                  <option value="All Products / Mixed Bulk Load">
                    {lang === 'hi' ? 'सभी उत्पाद (मिक्स थोक लोड)' : 'All Products (Mixed Bulk Load)'}
                  </option>
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={lang === 'hi' ? p.nameHi : p.nameEn}>
                      {lang === 'hi' ? p.nameHi : p.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#5A4032]">
                  {t.contact.qtyLabel}
                </label>
                <input
                  type="text"
                  required
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  placeholder={t.contact.qtyPh}
                  className="w-full rounded-xl border border-[#DFC9AE] bg-[#FBF7F0] px-4 py-3 text-sm text-[#261710] outline-none transition focus:border-[#C2591B] focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1F7A4D] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#17613C] cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>{t.contact.submitWa}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
