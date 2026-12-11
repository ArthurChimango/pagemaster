'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  BRAND_LOGOS,
  SIMULATOR_URL,
  WHATSAPP_URL,
  productFocusOptions,
} from '../lib/siteData';

export default function EntryGate() {
  const gateRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !gateRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      const words = gateRef.current.querySelectorAll('[data-split-word]');
      const reveals = gateRef.current.querySelectorAll('[data-entry-reveal]');
      const opts = gateRef.current.querySelectorAll('[data-entry-opt]');

      if (words.length) {
        tl.from(words, {
          yPercent: 100,
          opacity: 0,
          duration: 0.75,
          stagger: 0.032,
          clearProps: 'transform,opacity',
        });
      }

      if (reveals.length) {
        tl.from(
          reveals,
          {
            y: 18,
            opacity: 0,
            duration: 0.58,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }

      if (opts.length) {
        tl.from(
          opts,
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.065,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        );
      }
    }, gateRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={gateRef}
      className="pm-entry surface-cobalt"
      aria-labelledby="heading-entry"
    >
      <div className="pm-hero-grid-bg" aria-hidden="true" />
      <div className="pm-hero-glow" aria-hidden="true" />

      <div className="pm-container pm-entry-shell">
        <header className="pm-entry-topbar" data-entry-reveal="">
          <Link href="/site" aria-label="PageMaster, ir para o site completo">
            <Image
              src={BRAND_LOGOS.horizontalDark}
              alt="PageMaster"
              width={168}
              height={38}
              priority
              className="pm-entry-logo"
            />
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pm-entry-wa-link"
          >
            <SolarIcon name="chat-round-dots-linear" size={16} />
            <span>WhatsApp direto</span>
          </a>
        </header>

        <div className="pm-entry-body">
          <div className="pm-entry-pill" data-entry-reveal="">
            <span>A partir de R$ 490</span>
            <span aria-hidden="true">·</span>
            <span>Pronto em 5 a 10 dias</span>
            <span aria-hidden="true">·</span>
            <span>Sem mensalidade</span>
          </div>

          <div id="heading-entry">
            <SplitHeading
              as="h1"
              mode="hero"
              className="pm-entry-title"
              text="O que você quer criar para o seu negócio?"
            />
          </div>

          <p className="pm-entry-lead" data-entry-reveal="">
            Escolha uma opção abaixo. O site abre apenas as informações,
            exemplos reais e o valor exato daquele projeto, já pronto para você
            chamar no WhatsApp.
          </p>

          <div
            className="pm-entry-card"
            data-entry-reveal=""
            role="group"
            aria-label="Escolha o tipo de projeto"
          >
            <div className="pm-entry-card-head">
              <span className="pm-entry-card-badge">
                <SolarIcon name="bolt-circle-linear" size={15} />
                <span>Escolha o formato para abrir</span>
              </span>
            </div>

            <div className="pm-entry-options">
              {productFocusOptions.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  data-entry-opt=""
                  className="pm-entry-opt"
                >
                  <span className="pm-entry-opt-icon" aria-hidden="true">
                    <SolarIcon name={item.icon} size={22} />
                  </span>

                  <span className="pm-entry-opt-copy">
                    <span className="pm-entry-opt-row">
                      <strong>{item.shortLabel}</strong>
                      <span className="pm-entry-opt-price tabular">
                        {item.priceHint}
                      </span>
                    </span>
                    <span className="pm-entry-opt-desc">{item.shortDesc}</span>
                  </span>

                  <span className="pm-entry-opt-arrow" aria-hidden="true">
                    <SolarIcon name="arrow-right-linear" size={19} />
                  </span>
                </Link>
              ))}
            </div>

            <div className="pm-entry-card-footer">
              <Link href="/site" className="pm-entry-secondary-btn">
                <span>Ver todos os serviços do site</span>
              </Link>

              <a href={SIMULATOR_URL} className="pm-entry-secondary-link">
                <SolarIcon name="calculator-minimalistic-linear" size={16} />
                <span>Simular orçamento</span>
              </a>
            </div>
          </div>

          <p className="pm-entry-footnote" data-entry-reveal="">
            <SolarIcon name="shield-check-linear" size={16} />
            <span>
              Pagamento 50/50 após a prévia ou integral · Domínio .com.br e
              hospedagem no Netlify ou Cloudflare no seu nome
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
