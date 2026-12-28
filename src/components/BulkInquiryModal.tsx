import { MessageCircle, Phone, ShieldAlert, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { Product } from '../data/products';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { ModalShell } from './ModalShell';

interface BulkInquiryModalProps {
  product: Product | null;
  onClose: () => void;
}

const QUANTITY_PRESETS = ['5 Cartons', '10 Cartons', '25 Cartons', '50+ Cartons (Full Load)'];
const QUANTITY_PRESETS_HI = ['5 कार्टन', '10 कार्टन', '25 कार्टन', '50+ कार्टन (फुल लोड)'];

export function BulkInquiryModal({ product, onClose }: BulkInquiryModalProps) {
  const { lang, t } = useLanguage();
  const [packSize, setPackSize] = useState('');
  const [quantity, setQuantity] = useState(QUANTITY_PRESETS[0]);
  const [shopName, setShopName] = useState('');
  const [city, setCity] = useState('');

  useEffect(() => {
    if (product) {
      setPackSize(product.packSizes[0] ?? '');
      setQuantity(lang === 'hi' ? QUANTITY_PRESETS_HI[0] : QUANTITY_PRESETS[0]);
    }
  }, [product, lang]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!product) return;

    const pName = lang === 'hi' ? product.nameHi : product.nameEn;
    const msg =
      lang === 'hi'
        ? `नमस्ते ${SITE_CONFIG.companyName},\nमैं इस उत्पाद के थोक (Wholesale/Bulk) रेट जानना चाहता हूँ:\n• उत्पाद: ${pName} (${product.brandTag})\n• पैक साइज: ${packSize}\n• मात्रा: ${quantity}\n• दुकान/फर्म: ${shopName || '-'}\n• शहर/जिला: ${city || '-'}`
        : `Hello ${SITE_CONFIG.companyName},\nI want a wholesale/bulk quote for:\n• Product: ${pName} (${product.brandTag})\n• Pack Size: ${packSize}\n• Quantity: ${quantity}\n• Shop/Firm: ${shopName || '-'}\n• City/District: ${city || '-'}`;

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <ModalShell open={Boolean(product)} onClose={onClose} maxWidthClass="max-w-lg">
      {product && (
        <>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#261710]">
                {t.inquiryModal.title}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#C2591B]">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span>{t.inquiryModal.wholesaleOnly}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-full border border-[#DFC9AE] bg-white p-2 text-[#4A3225] transition hover:bg-[#F3E7D8] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 flex items-center gap-4 rounded-2xl border border-[#E5CFB4] bg-white p-3">
            <img
              src={product.image}
              alt={lang === 'hi' ? product.nameHi : product.nameEn}
              className="h-18 w-18 shrink-0 rounded-xl object-cover"
            />
            <div>
              <div className="text-[11px] font-bold text-[#C2591B] uppercase">
                {product.brandTag}
              </div>
              <div className="font-display text-lg font-bold text-[#261710]">
                {lang === 'hi' ? product.nameHi : product.nameEn}
              </div>
              <div className="text-xs font-medium text-[#5A4032]">
                {lang === 'hi' ? product.moqHi : product.moqEn}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#4A3225]">
                {t.inquiryModal.packSize}
              </label>
              <div className="flex flex-wrap gap-2">
                {product.packSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setPackSize(size)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                      packSize === size
                        ? 'bg-[#C2591B] text-white'
                        : 'border border-[#DFC9AE] bg-white text-[#4A3225] hover:border-[#C2591B]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#4A3225]">
                {t.inquiryModal.quantityLabel}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(lang === 'hi' ? QUANTITY_PRESETS_HI : QUANTITY_PRESETS).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQuantity(preset)}
                    className={`rounded-lg px-3 py-2 text-xs font-bold transition cursor-pointer ${
                      quantity === preset
                        ? 'bg-[#261710] text-white'
                        : 'border border-[#DFC9AE] bg-white text-[#4A3225] hover:border-[#261710]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A3225]">
                  {t.inquiryModal.shopLabel}
                </label>
                <input
                  type="text"
                  required
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder={t.inquiryModal.shopPh}
                  className="w-full rounded-xl border border-[#DFC9AE] bg-white px-3.5 py-2.5 text-sm text-[#261710] outline-none focus:border-[#C2591B]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A3225]">
                  {t.inquiryModal.cityLabel}
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t.inquiryModal.cityPh}
                  className="w-full rounded-xl border border-[#DFC9AE] bg-white px-3.5 py-2.5 text-sm text-[#261710] outline-none focus:border-[#C2591B]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F7A4D] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#17613C] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.inquiryModal.sendWa}</span>
            </button>

            <a
              href={SITE_CONFIG.phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DFC9AE] bg-white px-5 py-3 text-xs font-bold text-[#C2591B] transition hover:border-[#C2591B]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>
                {t.inquiryModal.orCall}: {SITE_CONFIG.phoneDisplay}
              </span>
            </a>
          </form>
        </>
      )}
    </ModalShell>
  );
}
