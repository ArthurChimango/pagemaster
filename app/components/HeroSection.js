'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  SIMULATOR_URL,
  WHATSAPP_URL,
  buildWhatsAppUrl,
  getProductFocusById,
  heroSpecs,
  productFocusOptions,
  projects,
} from '../lib/siteData';

const ALL_PHONE_SITES = [
  projects[0], // Instituto Ferreira Filippo
  projects[2], // NINNO Mercado do Bebê
  projects[3], // Cris Teixeira Camuflagem
  projects[1], // Ecossistema IsaBlack
  projects[6], // CR Buffet
  projects[7], // Ecap Jr
  projects[8], // Casa Pronta Udi
];

export default function HeroSection({
  activeFocus = 'all',
  onSelectFocus,
  onOpenWhatsApp,
}) {
  const heroRef = useRef(null);
  const phoneRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { prefersReducedMotion, scrollTo } = useSmoothScroll();

  const currentFocus = getProductFocusById(activeFocus);

  const phoneSites = useMemo(() => {
    if (!currentFocus) return ALL_PHONE_SITES;
    const matched = projects.filter((p) =>
      currentFocus.projectIds.includes(p.id)
    );
    return matched.length ? matched : ALL_PHONE_SITES;
  }, [currentFocus]);

  const safeIndex = activeIndex % phoneSites.length;
  const activeSite = phoneSites[safeIndex];

  // Auto-rotate sites inside the phone screen
  useEffect(() => {
    if (prefersReducedMotion || isPaused || phoneSites.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % phoneSites.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, phoneSites.length]);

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
      (prev) => (prev - 1 + phoneSites.length) % phoneSites.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % phoneSites.length);
  };

  const primaryWhatsAppUrl = currentFocus
    ? buildWhatsAppUrl(currentFocus.whatsappMessage)
    : WHATSAPP_URL;

  const handleFocusClick = (focusId) => {
    setActiveIndex(0);
    if (onSelectFocus) {
      onSelectFocus(focusId);
    }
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
          {currentFocus && (
            <Link href="/comecar" className="pm-hero-back-btn">
              <SolarIcon name="arrow-left-linear" size={15} />
              <span>Trocar tipo de projeto</span>
            </Link>
          )}

          <div className="pm-hero-pill" data-hero-reveal="">
            {currentFocus ? (
              <span>{currentFocus.pill}</span>
            ) : (
              <>
                <span>A partir de R$ 490</span>
                <span className="pm-hero-pill-dot" aria-hidden="true">
                  ·
                </span>
                <span>Pronto em 5 a 10 dias</span>
                <span className="pm-hero-pill-dot" aria-hidden="true">
                  ·
                </span>
                <span>Sem mensalidade</span>
              </>
            )}
          </div>

          {currentFocus ? (
            <h1 className="pm-hero-title">
              {currentFocus.shortLabel}{' '}
              <span className="pm-hero-title-accent">
                ({currentFocus.priceHint})
              </span>{' '}
              pronto para gerar contatos.
            </h1>
          ) : (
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
          )}

          <p className="pm-hero-lead" data-hero-reveal="">
            {currentFocus
              ? currentFocus.lead
              : 'Crio sistemas web sob medida, lojas com painel próprio e landing pages em HTML ou Next.js. A hospedagem fica na sua conta do Netlify ou Cloudflare, sem mensalidade, e você pode pagar 50% só depois de aprovar a prévia.'}
          </p>

          {!currentFocus && (
            <div
              className="pm-hero-filter"
              data-hero-reveal=""
              role="group"
              aria-label="Filtrar o site pelo tipo de projeto"
            >
              <div className="pm-hero-filter-head">
                <span className="pm-hero-filter-label">
                  O que você quer criar hoje? Clique para filtrar o site:
                </span>
              </div>

              <div className="pm-hero-filter-grid">
                {productFocusOptions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={false}
                    className="pm-hero-filter-btn"
                    onClick={() => handleFocusClick(item.id)}
                  >
                    <span className="pm-hero-filter-btn-top">
                      <SolarIcon name={item.icon} size={16} />
                      <strong>{item.shortLabel}</strong>
                    </span>
                    <span className="pm-hero-filter-btn-price tabular">
                      {item.priceHint}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pm-hero-actions" data-hero-reveal="">
            {currentFocus ? (
              <>
                {onOpenWhatsApp ? (
                  <button
                    type="button"
                    className="pm-btn pm-btn-light"
                    onClick={onOpenWhatsApp}
                  >
                    <SolarIcon name="chat-round-dots-linear" size={18} />
                    <span>Fechar {currentFocus.shortLabel} no WhatsApp</span>
                    <SolarIcon name="arrow-right-up-linear" size={17} />
                  </button>
                ) : (
                  <a
                    href={primaryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pm-btn pm-btn-light"
                  >
                    <SolarIcon name="chat-round-dots-linear" size={18} />
                    <span>Fechar {currentFocus.shortLabel} no WhatsApp</span>
                    <SolarIcon name="arrow-right-up-linear" size={17} />
                  </a>
                )}

                <a
                  href="#pacotes"
                  className="pm-btn pm-btn-wa-dark"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#pacotes');
                  }}
                >
                  <span>Ver detalhes e preço</span>
                  <SolarIcon name="arrow-right-linear" size={18} />
                </a>

                <a
                  href="#contato"
                  className="pm-btn pm-btn-outline-dark"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contato');
                  }}
                >
                  <span>Montar ficha rápida</span>
                </a>
              </>
            ) : (
              <>
                <a href={SIMULATOR_URL} className="pm-btn pm-btn-light">
                  <SolarIcon name="calculator-minimalistic-linear" size={18} />
                  <span>Simular orçamento</span>
                  <SolarIcon name="arrow-right-linear" size={18} />
                </a>

                {onOpenWhatsApp ? (
                  <button
                    type="button"
                    className="pm-btn pm-btn-wa-dark"
                    onClick={onOpenWhatsApp}
                  >
                    <SolarIcon name="chat-round-dots-linear" size={18} />
                    <span>Chamar no WhatsApp</span>
                    <SolarIcon name="arrow-right-up-linear" size={17} />
                  </button>
                ) : (
                  <a
                    href={primaryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pm-btn pm-btn-wa-dark"
                  >
                    <SolarIcon name="chat-round-dots-linear" size={18} />
                    <span>Chamar no WhatsApp</span>
                    <SolarIcon name="arrow-right-up-linear" size={17} />
                  </a>
                )}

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
              </>
            )}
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
                  {safeIndex + 1}/{phoneSites.length}
                </span>
              </div>

              {/* Viewport cycling through real mobile site screenshots */}
              <div className="pm-phone-viewport">
                {phoneSites.map((site, idx) => (
                  <a
                    key={site.id}
                    href={site.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={idx === safeIndex ? 0 : -1}
                    aria-hidden={idx !== safeIndex}
                    aria-label={`Abrir site real: ${site.title}`}
                    className={`pm-phone-slide${idx === safeIndex ? ' is-active' : ''}`}
                  >
                    <Image
                      src={site.mobilePreview || site.image}
                      alt={`Prévia no celular do site ${site.title}`}
                      fill
                      priority={idx === 0}
                      sizes="310px"
                      className="pm-phone-slide-img"
                      style={{ objectPosition: 'center top' }}
                    />
                  </a>
                ))}
              </div>

              {/* Compact bottom bar with active site name + link */}
              <div className="pm-phone-footer-bar">
                <div className="pm-phone-footer-meta">
                  <strong className="pm-phone-footer-title">
                    {activeSite.title}
                  </strong>
                  <span className="pm-phone-footer-cat">
                    {activeSite.categoryLabel}
                  </span>
                </div>
                <a
                  href={activeSite.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-phone-footer-cta"
                >
                  <span>Abrir</span>
                  <SolarIcon name="arrow-right-up-linear" size={13} />
                </a>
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
              {phoneSites.map((site, idx) => (
                <button
                  key={site.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIndex}
                  aria-label={`Ver ${site.title}`}
                  className={`pm-phone-dot${idx === safeIndex ? ' is-active' : ''}`}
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
