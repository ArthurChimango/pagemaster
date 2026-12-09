'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import { SIMULATOR_URL, WHATSAPP_URL, guarantees, steps } from '../lib/siteData';

gsap.registerPlugin(ScrollTrigger);

const GUARANTEE_ICONS = {
  wallet: 'wallet-money-linear',
  document: 'document-text-linear',
  shield: 'shield-check-linear',
  clock: 'clock-circle-linear',
};

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const ledgerRef = useRef(null);
  const progressRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (progressRef.current && ledgerRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: ledgerRef.current,
              start: 'top 76%',
              end: 'bottom 68%',
              scrub: 0.4,
            },
          }
        );
      }

      const rows = sectionRef.current.querySelectorAll('[data-step-row]');
      rows.forEach((row) => {
        gsap.from(row, {
          x: -18,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
        });
      });

      const cells = sectionRef.current.querySelectorAll('[data-guarantee-cell]');
      if (cells.length) {
        gsap.from(cells, {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: cells[0],
            start: 'top 86%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="como-funciona"
      className="pm-section pm-section-paper"
      aria-labelledby="heading-processo"
    >
      <div className="pm-container">
        <div className="pm-section-header">
          <div id="heading-processo">
            <SplitHeading
              as="h2"
              className="pm-section-title"
              text="Do seu áudio no WhatsApp até o site publicado."
            />
          </div>
          <p className="pm-section-summary">
            Um fluxo direto, sem reuniões intermináveis e sem burocracia: você
            explica o negócio, revisa a prévia visual e entra no ar em poucos
            dias úteis.
          </p>
        </div>

        <div ref={ledgerRef} className="pm-process-ledger">
          <div className="pm-process-progress-track" aria-hidden="true">
            <div ref={progressRef} className="pm-process-progress-fill" />
          </div>

          {steps.map((step) => (
            <article
              key={step.number}
              className="pm-step-row"
              data-step-row=""
            >
              <div className="pm-step-meta">
                <span className="pm-step-num tabular">{step.number}</span>
                <span className="pm-step-timing">{step.timing}</span>
              </div>
              <h3 className="pm-step-title">{step.title}</h3>
              <p className="pm-step-desc">{step.description}</p>
            </article>
          ))}
        </div>

        <div className="pm-guarantees-wrap">
          <h3 className="pm-guarantees-heading">
            Regras abertas e garantias de entrega
          </h3>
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
                      size={20}
                    />
                  </span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="pm-cta-band surface-obsidian">
          <div className="pm-cta-band-copy">
            <h3>Quer ver quanto fica para o seu negócio?</h3>
            <p>
              Monte seu pacote em menos de 2 minutos no simulador ou tire suas
              dúvidas direto comigo no WhatsApp.
            </p>
          </div>
          <div className="pm-cta-band-actions">
            <a href={SIMULATOR_URL} className="pm-btn pm-btn-cobalt">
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
