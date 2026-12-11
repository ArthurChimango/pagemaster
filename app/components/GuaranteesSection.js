'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import { SIMULATOR_URL, WHATSAPP_URL, guarantees } from '../lib/siteData';

gsap.registerPlugin(ScrollTrigger);

const GUARANTEE_ICONS = {
  wallet: 'wallet-money-linear',
  document: 'document-text-linear',
  shield: 'shield-check-linear',
  clock: 'clock-circle-linear',
};

export default function GuaranteesSection() {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const cells = sectionRef.current.querySelectorAll('[data-guarantee-cell]');
      if (!cells.length) return;

      gsap.from(cells, {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: cells[0],
          start: 'top 92%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="garantias"
      className="pm-section pm-section-ice"
      aria-labelledby="heading-garantias"
    >
      <div className="pm-container">
        <div className="pm-section-header">
          <div id="heading-garantias">
            <SplitHeading
              as="h2"
              className="pm-section-title"
              text="Regras abertas, contrato opcional e domínio no seu nome."
            />
          </div>
          <p className="pm-section-summary">
            Antes de fechar, você sabe como funciona o pagamento, o que fica
            registrado no seu nome e o valor de ajustes futuros.
          </p>
        </div>

        <div className="pm-guarantees-ledger">
          {guarantees.map((item) => (
            <article
              key={item.title}
              className="pm-guarantee-cell"
              data-guarantee-cell=""
            >
              <div className="pm-guarantee-head">
                <span className="pm-guarantee-icon" aria-hidden="true">
                  <SolarIcon
                    name={GUARANTEE_ICONS[item.icon] || 'check-circle-linear'}
                    size={21}
                  />
                </span>
                <h3>{item.title}</h3>
              </div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="pm-cta-band pm-cta-band-cobalt surface-cobalt">
          <div className="pm-cta-band-copy">
            <h3>Quer ver quanto custa o seu projeto?</h3>
            <p>
              Faça a conta em menos de 2 minutos no simulador ou mande um áudio
              no WhatsApp contando o que você vende.
            </p>
          </div>
          <div className="pm-cta-band-actions">
            <a href={SIMULATOR_URL} className="pm-btn pm-btn-light">
              <SolarIcon name="calculator-minimalistic-linear" size={18} />
              <span>Simular orçamento</span>
              <SolarIcon name="arrow-right-linear" size={18} />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-btn pm-btn-wa-dark"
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
