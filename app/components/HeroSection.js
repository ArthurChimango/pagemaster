'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  SIMULATOR_URL,
  WHATSAPP_URL,
  heroSpecs,
  projects,
} from '../lib/siteData';

const PHONE_SITES = [
  projects[0], // Instituto Ferreira Filippo
  projects[1], // Ecossistema IsaBlack
  projects[3], // Carlos Alberto Arquitetura
  projects[4], // CR Buffet
  projects[6], // Casa Pronta Udi
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const phoneRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { prefersReducedMotion, scrollTo } = useSmoothScroll();

  const activeSite = PHONE_SITES[activeIndex];

  // Auto-rotate sites inside the phone screen
  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PHONE_SITES.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  // Entrance choreography
  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
      });

      const words = heroRef.current.querySelectorAll('[data-split-word]');
      const copyEls = heroRef.current.querySelectorAll('[data-hero-reveal]');
      const specEls = heroRef.current.querySelectorAll('[data-hero-spec]');

      if (words.length) {
        tl.from(words, {
          yPercent: 108,
          opacity: 0,
          duration: 0.8,
          stagger: 0.035,
          clearProps: 'transform,opacity',
        });
      }

      if (copyEls.length) {
        tl.from(
          copyEls,
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.07,
            clearProps: 'transform,opacity',
          },
          '-=0.5'
        );
      }

      if (phoneRef.current) {
        tl.from(
          phoneRef.current,
          {
            y: 28,
            scale: 0.96,
            opacity: 0,
            duration: 0.8,
            clearProps: 'transform,opacity',
          },
          '-=0.65'
        );
      }

      if (specEls.length) {
        tl.from(
          specEls,
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.05,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + PHONE_SITES.length) % PHONE_SITES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PHONE_SITES.length);
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="pm-hero surface-cobalt"
      aria-label="Apresentação PageMaster"
    >
      <div className="pm-hero-grid-bg" aria-hidden="true" />
      <div className="pm-hero-glow" aria-hidden="true" />

      <div className="pm-container pm-hero-grid">
        <div className="pm-hero-copy">
          <div className="pm-hero-pill" data-hero-reveal="">
            <span>A partir de R$ 490</span>
            <span className="pm-hero-pill-dot" aria-hidden="true">
              ·
            </span>
            <span>Pronto em 5 a 10 dias</span>
            <span className="pm-hero-pill-dot" aria-hidden="true">
              ·
            </span>
            <span>Sem mensalidade</span>
          </div>

          <SplitHeading
            as="h1"
            mode="hero"
            className="pm-hero-title"
            segments={[
              { text: 'Sistemas web e páginas rápidas que ' },
              { text: 'geram contatos ', className: 'pm-hero-title-accent' },
              { text: 'no WhatsApp.' },
            ]}
          />

          <p className="pm-hero-lead" data-hero-reveal="">
            Crio sistemas web sob medida, lojas com painel próprio e landing
            pages em HTML ou Next.js. A hospedagem fica na sua conta do Netlify
            ou Cloudflare, sem mensalidade, e você pode pagar 50% só depois de
            aprovar a prévia.
          </p>

          <div className="pm-hero-actions" data-hero-reveal="">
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
              <span>Chamar no WhatsApp</span>
              <SolarIcon name="arrow-right-up-linear" size={17} />
            </a>

            <a
              href="#pacotes"
              className="pm-btn pm-btn-outline-dark"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#pacotes');
              }}
            >
              <span>Ver pacotes</span>
            </a>
          </div>

          <p className="pm-hero-footnote" data-hero-reveal="">
            <SolarIcon name="shield-check-linear" size={17} />
            <span>
              Domínio .com.br e hospedagem no seu CPF ou CNPJ · Você fala direto
              com quem programa, em Uberlândia (MG) e todo o Brasil
            </span>
          </p>
        </div>

        <div
          ref={phoneRef}
          className="pm-phone-showcase"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="pm-phone-device" aria-label="Prévia de sites no celular">
            <div className="pm-phone-side-btn pm-phone-btn-vol-up" aria-hidden="true" />
            <div className="pm-phone-side-btn pm-phone-btn-vol-dn" aria-hidden="true" />
            <div className="pm-phone-side-btn pm-phone-btn-power" aria-hidden="true" />

            <div className="pm-phone-screen">
              {/* Top status bar + dynamic island */}
              <div className="pm-phone-statusbar" aria-hidden="true">
                <span className="pm-phone-time">9:41</span>
                <span className="pm-phone-island" />
                <span className="pm-phone-signals">
                  <span className="pm-phone-signal-bar" />
                  <span className="pm-phone-signal-bar" />
                  <span className="pm-phone-signal-bar" />
                  <span className="pm-phone-battery" />
                </span>
              </div>

              {/* Mobile browser address bar */}
              <div className="pm-phone-browser-bar">
                <span className="pm-phone-lock" aria-hidden="true">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                </span>
                <span className="pm-phone-url">{activeSite.domain}</span>
                <span className="pm-phone-counter tabular">
                  {activeIndex + 1}/{PHONE_SITES.length}
                </span>
              </div>

              {/* Viewport cycling through real sites */}
              <div className="pm-phone-viewport">
                {PHONE_SITES.map((site, idx) => (
                  <div
                    key={site.id}
                    className={`pm-phone-slide${idx === activeIndex ? ' is-active' : ''}`}
                    aria-hidden={idx !== activeIndex}
                  >
                    <Image
                      src={site.image}
                      alt={site.alt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1080px) 300px, 310px"
                      className="pm-phone-slide-img"
                      style={{ objectPosition: site.focalPosition }}
                    />
                    <div className="pm-phone-slide-scrim" aria-hidden="true" />

                    <div className="pm-phone-slide-top">
                      <span className="pm-phone-slide-badge">
                        {site.categoryLabel}
                      </span>
                    </div>

                    <div className="pm-phone-slide-card">
                      <span className="pm-phone-slide-segment">
                        {site.segment}
                      </span>
                      <strong className="pm-phone-slide-title">
                        {site.title}
                      </strong>
                      <p className="pm-phone-slide-desc">{site.description}</p>
                      <a
                        href={site.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={idx === activeIndex ? 0 : -1}
                        className="pm-phone-slide-cta"
                      >
                        <span>Abrir site ao vivo</span>
                        <SolarIcon name="arrow-right-up-linear" size={14} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Home indicator */}
              <div className="pm-phone-home-bar" aria-hidden="true" />
            </div>
          </div>

          <div
            className="pm-phone-controls"
            role="group"
            aria-label="Navegar pelos sites no celular"
          >
            <button
              type="button"
              className="pm-phone-nav-btn"
              onClick={handlePrev}
              aria-label="Ver site anterior"
            >
              <SolarIcon name="arrow-left-linear" size={16} />
            </button>

            <div className="pm-phone-dots" role="tablist" aria-label="Projetos em exibição">
              {PHONE_SITES.map((site, idx) => (
                <button
                  key={site.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Ver ${site.title}`}
                  className={`pm-phone-dot${idx === activeIndex ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="pm-phone-nav-btn"
              onClick={handleNext}
              aria-label="Ver próximo site"
            >
              <SolarIcon name="arrow-right-linear" size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="pm-container pm-hero-specs" aria-label="Condições principais">
        {heroSpecs.map((spec) => (
          <div className="pm-spec-item" key={spec.label} data-hero-spec="">
            <span className="pm-spec-label">{spec.label}</span>
            <span className="pm-spec-value tabular">{spec.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
