'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from './SplitHeading';
import { useSmoothScroll } from './SmoothScrollProvider';
import { steps } from '../lib/siteData';

gsap.registerPlugin(ScrollTrigger);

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
              scrub: 0.6,
            },
          }
        );
      }

      const rows = sectionRef.current.querySelectorAll('[data-step-row]');
      rows.forEach((row) => {
        gsap.from(row, {
          x: -14,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: row,
            start: 'top 92%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="como-funciona"
      className="pm-section pm-section-ice"
      aria-labelledby="heading-processo"
    >
      <div className="pm-container">
        <div className="pm-section-header">
          <div id="heading-processo">
            <SplitHeading
              as="h2"
              className="pm-section-title"
              text="Do áudio no WhatsApp até o projeto no ar."
            />
          </div>
          <p className="pm-section-summary">
            Você fala direto comigo, sem fila de reuniões. Explica o negócio,
            revisa a prévia e coloca o projeto no ar em poucos dias úteis.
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
      </div>
    </section>
  );
}
