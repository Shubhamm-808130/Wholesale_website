import { Boxes, ChevronUp, MessageCircle, Package, Phone, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, type Product, type ProductCategory } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { AnimatedGroup } from './motion-primitives/AnimatedGroup';
import {
  Disclosure,
  DisclosureContent,
  DisclosureTrigger,
} from './motion-primitives/Disclosure';
import { InView } from './motion-primitives/InView';

interface ProductsSectionProps {
  onInquireProduct: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  'all',
  'flours-sattu',
  'pasta-vermicelli',
  'spices-soya',
];

const imageVariants = {
  collapsed: { scale: 1, filter: 'blur(0px)' },
  expanded: { scale: 1.1, filter: 'blur(3px)' },
};

const contentVariants = {
  collapsed: { opacity: 0, y: 0 },
  expanded: { opacity: 1, y: 0 },
};

const springTransition = {
  type: 'spring' as const,
  stiffness: 26.7,
  damping: 4.1,
  mass: 0.2,
};

function ProductDisclosureCard({
  product,
  onInquireProduct,
}: {
  product: Product;
  onInquireProduct: (product: Product) => void;
}) {
  const { lang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className="relative h-[390px] w-full overflow-hidden rounded-3xl border border-[#E8D9C5] bg-[#261710] shadow-md transition-shadow duration-300 hover:shadow-xl hover:shadow-[#7D411A]/15">
      {/* Clickable Studio Image with Blur + Scale Spring Animation */}
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        className="h-full w-full cursor-pointer"
      >
        <motion.img
          src={product.image}
          alt={lang === 'hi' ? product.nameHi : product.nameEn}
          loading="lazy"
          className="pointer-events-none h-full w-full select-none object-cover"
          animate={isOpen ? 'expanded' : 'collapsed'}
          variants={imageVariants}
          transition={springTransition}
        />
      </div>

      {/* Motion-Primitives Glassmorphic Disclosure Overlay */}
      <Disclosure
        onOpenChange={setIsOpen}
        open={isOpen}
        className="absolute right-0 bottom-0 left-0 z-20 rounded-t-2xl border-t border-white/20 bg-[#1E120B]/45 px-4 pt-3 text-white backdrop-blur-xl"
        variants={contentVariants}
        transition={springTransition}
      >
        <DisclosureTrigger>
          <button
            className="flex w-full items-center justify-between gap-2 pb-3 text-left cursor-pointer focus:outline-none"
            type="button"
          >
            <h3 className="font-display text-lg font-bold leading-snug text-white drop-shadow-xs">
              {lang === 'hi' ? product.nameHi : product.nameEn}
            </h3>
            <ChevronUp
              className={`h-4 w-4 shrink-0 text-[#F7D070] transition-transform duration-300 ${
                isOpen ? 'rotate-180' : 'rotate-0'
              }`}
            />
          </button>
        </DisclosureTrigger>

        <DisclosureContent>
          <div className="flex flex-col border-t border-white/15 pt-2.5 pb-4 text-xs text-white/90">
            <p className="line-clamp-3 leading-relaxed">
              {lang === 'hi' ? product.descriptionHi : product.descriptionEn}
            </p>

            {/* Wholesale Specs */}
            <div className="mt-3 space-y-1.5 rounded-xl border border-white/15 bg-black/25 p-2.5 text-xs backdrop-blur-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1 font-semibold text-[#E5D3BC]">
                  <Boxes className="h-3.5 w-3.5 text-[#F7D070]" />
                  {t.productsSection.moqLabel}:
                </span>
                <span className="font-bold text-white">
                  {lang === 'hi' ? product.moqHi : product.moqEn}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1 font-semibold text-[#E5D3BC]">
                  <Package className="h-3.5 w-3.5 text-[#F7D070]" />
                  {t.productsSection.packLabel}:
                </span>
                <span className="font-semibold text-white">
                  {product.packSizes.join(', ')}
                </span>
              </div>
            </div>

            {/* Bulk Inquiry & Call Actions */}
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onInquireProduct(product);
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1F7A4D] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#17613C] cursor-pointer"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.productsSection.inquireBtn}</span>
              </button>
              <a
                href={SITE_CONFIG.phoneHref}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center justify-center gap-1 rounded-full border border-[#D8C2A8] bg-white px-3.5 py-2 text-xs font-bold text-[#261710] transition hover:border-[#C2591B]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C2591B]" />
                <span>{t.productsSection.callBtn}</span>
              </a>
            </div>
          </div>
        </DisclosureContent>
      </Disclosure>
    </article>
  );
}

export function ProductsSection({ onInquireProduct }: ProductsSectionProps) {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');

  const filteredProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="products" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <InView className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#F4E3CC] px-3.5 py-1 text-xs font-bold tracking-wide text-[#C2591B]">
            {t.productsSection.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-[#261710] sm:text-5xl">
            {t.productsSection.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A4032] sm:text-base">
            {t.productsSection.subtitle}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#E5C199] bg-[#FFF5E8] px-4 py-2 text-xs font-semibold text-[#C2591B]">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[#C2591B]" />
            <span>{t.productsSection.bulkNotice}</span>
          </div>
        </InView>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'border border-[#D8C2A8] bg-white text-[#261710] hover:border-[#C2591B]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="categoryPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#C2591B]"
                  />
                )}
                <span className="relative z-10">{t.productsSection.categories[cat]}</span>
              </button>
            );
          })}
        </div>

        {/* Product Disclosure Grid */}
        <AnimatedGroup
          key={selectedCategory}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredProducts.map((product) => (
            <ProductDisclosureCard
              key={product.id}
              product={product}
              onInquireProduct={onInquireProduct}
            />
          ))}
        </AnimatedGroup>
      </div>
    </section>
  );
}
