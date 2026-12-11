'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import HeroSection from '../components/HeroSection';
import SystemsSection from '../components/SystemsSection';
import ProcessSection from '../components/ProcessSection';
import PricingSection from '../components/PricingSection';
import PortfolioSection from '../components/PortfolioSection';
import GuaranteesSection from '../components/GuaranteesSection';
import FaqSection from '../components/FaqSection';
import ContactSection from '../components/ContactSection';
import SiteFooter from '../components/SiteFooter';
import WhatsAppFloat from '../components/WhatsAppFloat';
import WhatsAppPickerModal from '../components/WhatsAppPickerModal';
import SolarIcon from '../components/SolarIcon';
import { useSmoothScroll } from '../components/SmoothScrollProvider';
import { getProductFocusById } from '../lib/siteData';

export default function SitePage() {
  const [activeFocus, setActiveFocus] = useState('all');
  const [selectedPackage, setSelectedPackage] = useState('');
  const [selectionStamp, setSelectionStamp] = useState(0);
  const [waModalOpen, setWaModalOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const focoParam = params.get('foco');
    const matched = getProductFocusById(focoParam);
    if (matched) {
      setActiveFocus(matched.id);
      setSelectedPackage(matched.defaultPackage);
      setSelectionStamp((n) => n + 1);
    }
  }, []);

  const currentFocus = getProductFocusById(activeFocus);

  const handleSelectFocus = (focusId) => {
    const nextId = focusId || 'all';
    setActiveFocus(nextId);

    const matched = getProductFocusById(nextId);
    if (matched) {
      setSelectedPackage(matched.defaultPackage);
      setSelectionStamp((n) => n + 1);
    }

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextId === 'all') {
        url.searchParams.delete('foco');
      } else {
        url.searchParams.set('foco', nextId);
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleSelectPackage = (pkgValue) => {
    setSelectedPackage(pkgValue);
    setSelectionStamp((n) => n + 1);
    scrollTo('#contato');
  };

  const handleOpenWhatsApp = () => {
    setWaModalOpen(true);
  };

  return (
    <>
      <SiteHeader mode="home" onOpenWhatsApp={handleOpenWhatsApp} />
      <main id="conteudo-principal">
        <HeroSection
          activeFocus={activeFocus}
          onSelectFocus={handleSelectFocus}
          onOpenWhatsApp={handleOpenWhatsApp}
        />

        {currentFocus && (
          <div
            className="pm-focus-bar"
            role="region"
            aria-label="Filtro de produto ativo"
          >
            <div className="pm-container pm-focus-bar-inner">
              <div className="pm-focus-bar-status">
                <span className="pm-focus-dot" aria-hidden="true" />
                <span>
                  Você escolheu:{' '}
                  <strong>
                    {currentFocus.shortLabel} ({currentFocus.priceHint})
                  </strong>
                </span>
              </div>

              <div className="pm-focus-bar-actions">
                <button
                  type="button"
                  className="pm-focus-bar-link"
                  onClick={() => scrollTo('#pacotes')}
                >
                  <span>Ver preço</span>
                </button>
                <button
                  type="button"
                  className="pm-focus-bar-wa"
                  onClick={handleOpenWhatsApp}
                >
                  <SolarIcon name="chat-round-dots-linear" size={15} />
                  <span>Fechar no WhatsApp</span>
                </button>
                <Link href="/" className="pm-focus-bar-reset">
                  <span>Trocar opção</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {!currentFocus && (
          <SystemsSection onSelectPackage={handleSelectPackage} />
        )}
        <ProcessSection />
        <PricingSection
          activeFocus={activeFocus}
          onSelectFocus={handleSelectFocus}
          onSelectPackage={handleSelectPackage}
          onOpenWhatsApp={handleOpenWhatsApp}
        />
        <PortfolioSection
          activeFocus={activeFocus}
          onSelectFocus={handleSelectFocus}
          onOpenWhatsApp={handleOpenWhatsApp}
        />
        <GuaranteesSection />
        <FaqSection
          activeFocus={activeFocus}
          onSelectFocus={handleSelectFocus}
          onOpenWhatsApp={handleOpenWhatsApp}
        />
        <ContactSection
          activeFocus={activeFocus}
          selectedPackage={selectedPackage}
          selectionStamp={selectionStamp}
          onOpenWhatsApp={handleOpenWhatsApp}
        />
      </main>
      <SiteFooter mode="home" />
      <WhatsAppFloat onOpenWhatsApp={handleOpenWhatsApp} />
      <WhatsAppPickerModal
        isOpen={waModalOpen}
        activeFocus={activeFocus}
        onClose={() => setWaModalOpen(false)}
      />
    </>
  );
}
