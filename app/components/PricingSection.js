'use client';

import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  SIMULATOR_URL,
  WHATSAPP_URL,
  buildWhatsAppUrl,
  getProductFocusById,
  packages,
} from '../lib/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function PricingSection({
  activeFocus = 'all',
  onSelectFocus,
  onSelectPackage,
  onOpenWhatsApp,
}) {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  const currentFocus = getProductFocusById(activeFocus);

  const visiblePackages = useMemo(() => {
    if (!currentFocus) return packages;
    return packages.filter((pkg) => currentFocus.packageIds.includes(pkg.id));
  }, [currentFocus]);

  const whatsAppHref = currentFocus
    ? buildWhatsAppUrl(currentFocus.whatsappMessage)
    : WHATSAPP_URL;

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || currentFocus) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const cards = sectionRef.current.querySelectorAll('[data-pricing-tier]');
      if (!cards.length) return;

      gsap.from(cards, {
        y: 22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: cards[0],
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, currentFocus]);

  const gridModifier =
    visiblePackages.length === 1
      ? ' pm-pricing-grid--one'
      : visiblePackages.length === 2
        ? ' pm-pricing-grid--two'
        : '';

  return (
    <section
      ref={sectionRef}
      id="pacotes"
      className="pm-section pm-section-white"
      aria-labelledby="heading-pacotes"
    >
      <div className="pm-container">
        <div className="pm-section-header">
          <div id="heading-pacotes">
            {currentFocus ? (
              <h2 className="pm-section-title">{currentFocus.pricingTitle}</h2>
            ) : (
              <SplitHeading
                as="h2"
                className="pm-section-title"
                text="Preços abertos para você decidir sem surpresa."
              />
            )}
          </div>
          <div className="pm-section-summary-wrap">
            <p className="pm-section-summary">
              {currentFocus
                ? currentFocus.pricingSummary
                : 'Compare os pacotes abaixo. Você recebe o projeto ajustado para celular, com domínio e hospedagem na sua conta.'}
            </p>
            {currentFocus && onSelectFocus && (
              <button
                type="button"
                className="pm-inline-reset-btn"
                onClick={() => onSelectFocus('all')}
              >
                <span>Ver todos os {packages.length} pacotes</span>
              </button>
            )}
          </div>
        </div>

        <div className={`pm-pricing-grid${gridModifier}`}>
          {visiblePackages.map((pkg) => {
            const isHighlighted =
              pkg.featured || (currentFocus && visiblePackages.length === 1);
            return (
              <article
                key={pkg.id}
                data-pricing-tier=""
                className={`pm-tier${
                  isHighlighted ? ' pm-tier-featured surface-cobalt' : ''
                }`}
              >
                <div className="pm-tier-top">
                  <div className="pm-tier-meta-row">
                    <span className="pm-tier-tag">{pkg.tag}</span>
                    {pkg.featured && (
                      <span className="pm-tier-pill">Mais escolhido</span>
                    )}
                    {!pkg.featured &&
                      currentFocus &&
                      visiblePackages.length === 1 && (
                        <span className="pm-tier-pill">Selecionado</span>
                      )}
                  </div>

                  <h3>{pkg.name}</h3>

                  <div className="pm-tier-price-row">
                    <span className="pm-tier-price tabular">{pkg.price}</span>
                  </div>

                  <p className="pm-tier-billing">{pkg.billing}</p>
                  <p className="pm-tier-desc">{pkg.description}</p>

                  <ul className="pm-tier-list">
                    {pkg.items.map((line) => (
                      <li key={line}>
                        <span className="pm-tier-check" aria-hidden="true">
                          <SolarIcon name="check-read-linear" size={18} />
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className={`pm-btn ${
                    isHighlighted ? 'pm-btn-light' : 'pm-btn-cobalt'
                  }`}
                  style={{ width: '100%' }}
                  onClick={() => onSelectPackage(pkg.selectValue)}
                >
                  <span>{pkg.ctaLabel}</span>
                  <SolarIcon name="arrow-right-linear" size={18} />
                </button>
              </article>
            );
          })}
        </div>

        <div className="pm-pricing-rules">
          <p>
            <strong>Depois dos 30 dias de suporte:</strong> nenhuma mensalidade
            obrigatória. Se precisar de ajustes técnicos, você pede uma rodada
            avulsa por <strong>R$ 149</strong> ou entra no plano opcional de{' '}
            <strong>R$ 199/mês</strong>, sem fidelidade. O código-fonte continua
            sob propriedade da PageMaster, licenciado em contrato para uso do
            seu negócio.
          </p>
          <div className="pm-cta-band-actions">
            <a href={SIMULATOR_URL} className="pm-btn pm-btn-outline-light">
              <SolarIcon name="calculator-minimalistic-linear" size={18} />
              <span>Abrir simulador</span>
            </a>
            {onOpenWhatsApp ? (
              <button
                type="button"
                className="pm-btn pm-btn-wa-light"
                onClick={onOpenWhatsApp}
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>Falar no WhatsApp</span>
                <SolarIcon name="arrow-right-up-linear" size={17} />
              </button>
            ) : (
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-btn pm-btn-wa-light"
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>Falar no WhatsApp</span>
                <SolarIcon name="arrow-right-up-linear" size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
