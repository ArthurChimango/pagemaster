'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import { SIMULATOR_URL, WHATSAPP_URL, packages } from '../lib/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function PricingSection({ onSelectPackage }) {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const cards = sectionRef.current.querySelectorAll('[data-pricing-tier]');
      if (!cards.length) return;

      gsap.from(cards, {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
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
  }, [prefersReducedMotion]);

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
            <SplitHeading
              as="h2"
              className="pm-section-title"
              text="Preços abertos para você decidir sem surpresa."
            />
          </div>
          <p className="pm-section-summary">
            Escolha o formato que combina com o momento do seu negócio. Todos os
            projetos saem prontos para celular, com domínio e hospedagem no seu
            nome.
          </p>
        </div>

        <div className="pm-pricing-grid">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              data-pricing-tier=""
              className={`pm-tier${
                pkg.featured ? ' pm-tier-featured surface-obsidian' : ''
              }`}
            >
              <div className="pm-tier-top">
                <div className="pm-tier-meta-row">
                  <span className="pm-tier-tag">{pkg.tag}</span>
                  {pkg.featured && (
                    <span className="pm-tier-pill">Mais escolhido</span>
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
                  pkg.featured ? 'pm-btn-cobalt' : 'pm-btn-ink'
                }`}
                style={{ width: '100%' }}
                onClick={() => onSelectPackage(pkg.selectValue)}
              >
                <span>{pkg.ctaLabel}</span>
                <SolarIcon name="arrow-right-linear" size={18} />
              </button>
            </article>
          ))}
        </div>

        <div className="pm-pricing-rules">
          <p>
            <strong>Após os 30 dias de suporte:</strong> sem mensalidade
            obrigatória. Se precisar de ajustes técnicos depois desse prazo, você
            contrata uma rodada avulsa por <strong>R$ 149</strong> ou o plano
            opcional de <strong>R$ 199/mês</strong> (sem fidelidade). O código
            permanece sob propriedade intelectual da PageMaster, licenciado para
            uso do seu negócio em contrato.
          </p>
          <div className="pm-cta-band-actions">
            <a href={SIMULATOR_URL} className="pm-btn pm-btn-outline-light">
              <SolarIcon name="calculator-minimalistic-linear" size={18} />
              <span>Abrir simulador</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-btn pm-btn-wa-light"
            >
              <SolarIcon name="chat-round-dots-linear" size={18} />
              <span>Falar no WhatsApp</span>
              <SolarIcon name="arrow-right-up-linear" size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
