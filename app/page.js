'use client';

import { useState } from 'react';
import SiteHeader from './components/SiteHeader';
import HeroSection from './components/HeroSection';
import SystemsSection from './components/SystemsSection';
import ProcessSection from './components/ProcessSection';
import PricingSection from './components/PricingSection';
import PortfolioSection from './components/PortfolioSection';
import GuaranteesSection from './components/GuaranteesSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import SiteFooter from './components/SiteFooter';
import WhatsAppFloat from './components/WhatsAppFloat';
import { useSmoothScroll } from './components/SmoothScrollProvider';

export default function Home() {
  const [selectedPackage, setSelectedPackage] = useState('');
  const [selectionStamp, setSelectionStamp] = useState(0);
  const { scrollTo } = useSmoothScroll();

  const handleSelectPackage = (pkgValue) => {
    setSelectedPackage(pkgValue);
    setSelectionStamp((n) => n + 1);
    scrollTo('#contato');
  };

  return (
    <>
      <SiteHeader mode="home" />
      <main id="conteudo-principal">
        <HeroSection />
        <SystemsSection onSelectPackage={handleSelectPackage} />
        <ProcessSection />
        <PricingSection onSelectPackage={handleSelectPackage} />
        <PortfolioSection />
        <GuaranteesSection />
        <FaqSection />
        <ContactSection
          selectedPackage={selectedPackage}
          selectionStamp={selectionStamp}
        />
      </main>
      <SiteFooter mode="home" />
      <WhatsAppFloat />
    </>
  );
}
