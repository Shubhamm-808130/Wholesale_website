import Lenis from 'lenis';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BulkInquiryModal } from './components/BulkInquiryModal';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { MakingProcessSection } from './components/MakingProcessSection';
import { InfiniteSlider } from './components/motion-primitives/InfiniteSlider';
import { ProductsSection } from './components/ProductsSection';
import { WhyUsSection } from './components/WhyUsSection';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import type { Product } from './data/products';

function WholesaleAppContent() {
  const { t } = useLanguage();
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while any modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProduct || legalDoc) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProduct, legalDoc]);

  const handleNavigate = useCallback((target: string) => {
    const lenis = lenisRef.current;
    if (target === '#top') {
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.querySelector(target);
    if (el) {
      if (lenis) {
        lenis.scrollTo(el as HTMLElement, { offset: -72 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF7F0] text-[#261710]">
      <Header onNavigate={handleNavigate} />

      <main>
        <Hero onExploreClick={() => handleNavigate('#products')} />

        {/* Warm Marquee Strip */}
        <div className="border-y border-[#A64812]/20 bg-[#C2591B] py-3.5 text-white">
          <InfiniteSlider duration={26} gap={40}>
            {t.marquee.map((item) => (
              <span
                key={item}
                className="flex items-center gap-4 text-xs font-extrabold tracking-widest uppercase sm:text-sm"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#F7D070]" />
              </span>
            ))}
          </InfiniteSlider>
        </div>

        <ProductsSection onInquireProduct={(product) => setSelectedProduct(product)} />
        <MakingProcessSection />
        <WhyUsSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      <FloatingActions onScrollTop={() => handleNavigate('#top')} />

      <BulkInquiryModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <LegalModal
        docType={legalDoc}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <WholesaleAppContent />
    </LanguageProvider>
  );
}

export default App;
