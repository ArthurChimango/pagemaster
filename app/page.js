'use client';

import { useEffect, useState } from 'react';
import EntryGate from './components/EntryGate';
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
import SolarIcon from './components/SolarIcon';
import { useSmoothScroll } from './components/SmoothScrollProvider';
import {
  WHATSAPP_URL,
  buildWhatsAppUrl,
  getProductFocusById,
} from './lib/siteData';

export default function Home() {
  const [activeFocus, setActiveFocus] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState('');
  const [selectionStamp, setSelectionStamp] = useState(0);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const focoParam = params.get('foco');
    if (focoParam === 'all') {
      setActiveFocus('all');
      return;
    }
    const matched = getProductFocusById(focoParam);
    if (matched) {
      setActiveFocus(matched.id);
      setSelectedPackage(matched.defaultPackage);
      setSelectionStamp((n) => n + 1);
    }
  }, []);

  const currentFocus = activeFocus ? getProductFocusById(activeFocus) : null;
  const activeWhatsAppUrl = currentFocus
    ? buildWhatsAppUrl(currentFocus.whatsappMessage)
    : WHATSAPP_URL;

  const handleSelectFocus = (focusId) => {
    setActiveFocus(focusId);

    const matched = focusId ? getProductFocusById(focusId) : null;
    if (matched) {
      setSelectedPackage(matched.defaultPackage);
      setSelectionStamp((n) => n + 1);
    }

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (!focusId) {
        url.searchParams.delete('foco');
      } else {
        url.searchParams.set('foco', focusId);
      }
      window.history.replaceState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleBackToGate = () => {
    handleSelectFocus(null);
  };

  const handleSelectPackage = (pkgValue) => {
    setSelectedPackage(pkgValue);
    setSelectionStamp((n) => n + 1);
    scrollTo('#contato');
  };

  if (activeFocus === null) {
    return (
      <main id="conteudo-principal">
        <EntryGate onSelectFocus={handleSelectFocus} />
      </main>
    );
  }

  return (
    <>
      <SiteHeader mode="home" />
      <main id="conteudo-principal">
        <HeroSection
          activeFocus={activeFocus}
          onSelectFocus={handleSelectFocus}
          onBackToGate={handleBackToGate}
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
                <a
                  href={activeWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-focus-bar-wa"
                >
                  <SolarIcon name="chat-round-dots-linear" size={15} />
                  <span>Fechar no WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="pm-focus-bar-reset"
                  onClick={handleBackToGate}
                >
                  <span>Trocar opção</span>
                </button>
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
        />
        <PortfolioSection
          activeFocus={activeFocus}
          onSelectFocus={handleSelectFocus}
        />
        <GuaranteesSection />
        <FaqSection
          activeFocus={activeFocus}
          onSelectFocus={handleSelectFocus}
        />
        <ContactSection
          activeFocus={activeFocus}
          selectedPackage={selectedPackage}
          selectionStamp={selectionStamp}
        />
      </main>
      <SiteFooter mode="home" />
      <WhatsAppFloat href={activeWhatsAppUrl} />
    </>
  );
}
