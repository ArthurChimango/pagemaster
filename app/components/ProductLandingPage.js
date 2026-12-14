'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import SiteFooter from './SiteFooter';
import WhatsAppFloat from './WhatsAppFloat';
import WhatsAppPickerModal from './WhatsAppPickerModal';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  BRAND_LOGOS,
  SIMULATOR_URL,
  buildWhatsAppUrl,
  guarantees,
  steps,
} from '../lib/siteData';
import {
  getProductPageFaqs,
  getProductPageProjects,
} from '../lib/productPagesData';

gsap.registerPlugin(ScrollTrigger);

const GUARANTEE_ICONS = {
  wallet: 'wallet-money-linear',
  document: 'document-text-linear',
  shield: 'shield-check-linear',
  clock: 'clock-circle-linear',
};

export default function ProductLandingPage({ config }) {
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);
  const ledgerRef = useRef(null);
  const progressRef = useRef(null);
  const scrollBarRef = useRef(null);
  const { prefersReducedMotion, scrollTo } = useSmoothScroll();

  const pageProjects = getProductPageProjects(config.projectIds);
  const pageFaqs = getProductPageFaqs(config.faqIndices);

  // Header scroll progress bar
  useEffect(() => {
    const updateProgress = () => {
      if (!scrollBarRef.current || prefersReducedMotion) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0
          ? Math.min(1, Math.max(0, (window.scrollY || 0) / docHeight))
          : 0;
      scrollBarRef.current.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [prefersReducedMotion]);

  // Full GSAP choreography (Hero entrance + Parallax + Scroll reveals)
  useEffect(() => {
    if (prefersReducedMotion || !pageRef.current) return undefined;

    const ctx = gsap.context(() => {
      // 1. Hero entrance choreography
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      const heroWords = pageRef.current.querySelectorAll(
        '.pm-product-hero [data-split-word]'
      );
      const heroReveals = pageRef.current.querySelectorAll(
        '[data-product-hero-reveal]'
      );
      const heroSpecs = pageRef.current.querySelectorAll(
        '[data-product-hero-spec]'
      );

      if (heroBgRef.current) {
        heroTl.fromTo(
          heroBgRef.current,
          { scale: 1.09 },
          { scale: 1.02, duration: 1.4, ease: 'power2.out' },
          0
        );

        gsap.to(heroBgRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.pm-product-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (heroWords.length) {
        heroTl.from(
          heroWords,
          {
            yPercent: 105,
            opacity: 0,
            duration: 0.78,
            stagger: 0.03,
            clearProps: 'transform,opacity',
          },
          0.06
        );
      }

      if (heroReveals.length) {
        heroTl.from(
          heroReveals,
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.07,
            clearProps: 'transform,opacity',
          },
          '-=0.48'
        );
      }

      if (heroSpecs.length) {
        heroTl.from(
          heroSpecs,
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.36'
        );
      }

      // 2. Pricing cards stagger
      const tiers = pageRef.current.querySelectorAll('[data-anim-tier]');
      if (tiers.length) {
        gsap.from(tiers, {
          y: 22,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: tiers[0],
            start: 'top 84%',
            once: true,
          },
        });
      }

      // 3. Process scrubbed progress bar + step slide-ins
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

      const stepRows = pageRef.current.querySelectorAll('[data-anim-step]');
      stepRows.forEach((row) => {
        gsap.from(row, {
          x: -16,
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

      // 4. Portfolio cards cascade
      const projectCards = pageRef.current.querySelectorAll(
        '[data-anim-project]'
      );
      if (projectCards.length) {
        gsap.from(projectCards, {
          y: 22,
          opacity: 0,
          duration: 0.62,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: projectCards[0],
            start: 'top 86%',
            once: true,
          },
        });
      }

      // 5. Guarantees cascade
      const guaranteeCells = pageRef.current.querySelectorAll(
        '[data-anim-guarantee]'
      );
      if (guaranteeCells.length) {
        gsap.from(guaranteeCells, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: guaranteeCells[0],
            start: 'top 86%',
            once: true,
          },
        });
      }

      // 6. FAQ reveal
      const faqItems = pageRef.current.querySelectorAll('[data-anim-faq]');
      if (faqItems.length) {
        gsap.from(faqItems, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: faqItems[0],
            start: 'top 86%',
            once: true,
          },
        });
      }

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleAnchor = (event, href) => {
    event.preventDefault();
    scrollTo(href);
  };

  return (
    <div ref={pageRef} className={`pm-product-page pm-theme-${config.theme}`}>
      <header className="pm-header surface-obsidian is-scrolled">
        <div className="pm-container pm-header-inner">
          <Link
            className="pm-brand"
            href="/"
            aria-label="PageMaster, voltar para escolher outro projeto"
          >
            <Image
              src={BRAND_LOGOS.horizontalDark}
              alt="PageMaster"
              width={156}
              height={36}
              priority
              className="pm-brand-logo-img"
            />
          </Link>

          <nav className="pm-nav-desktop" aria-label="Navegação da página">
            <a
              href="#opcoes"
              className="pm-nav-link"
              onClick={(e) => handleAnchor(e, '#opcoes')}
            >
              Opções e preços
            </a>
            <a
              href="#como-funciona"
              className="pm-nav-link"
              onClick={(e) => handleAnchor(e, '#como-funciona')}
            >
              Como funciona
            </a>
            <a
              href="#exemplos"
              className="pm-nav-link"
              onClick={(e) => handleAnchor(e, '#exemplos')}
            >
              Exemplos reais
            </a>
            <a
              href="#duvidas"
              className="pm-nav-link"
              onClick={(e) => handleAnchor(e, '#duvidas')}
            >
              Dúvidas
            </a>
            <Link href="/" className="pm-nav-link">
              Trocar projeto
            </Link>
          </nav>

          <div className="pm-header-actions">
            <Link className="pm-btn-nav-cobalt" href="/">
              <SolarIcon name="arrow-left-linear" size={16} />
              <span>Trocar opção</span>
            </Link>
            <button
              type="button"
              className="pm-btn-nav-wa"
              onClick={() => setWaModalOpen(true)}
            >
              <SolarIcon name="chat-round-dots-linear" size={16} />
              <span>WhatsApp</span>
            </button>
          </div>

          <div className="pm-mobile-controls">
            <Link href="/" className="pm-product-mobile-back">
              <span>Trocar</span>
            </Link>
            <button
              type="button"
              className="pm-mobile-wa-pill"
              onClick={() => setWaModalOpen(true)}
              aria-label="Escolher opção e falar no WhatsApp"
            >
              <SolarIcon name="chat-round-dots-linear" size={16} />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
        <div
          ref={scrollBarRef}
          className="pm-scroll-progress"
          aria-hidden="true"
        />
      </header>

      <main id="conteudo-principal">
        {/* HERO EXPANDIDO COM IMAGEM DE FUNDO DO PRODUTO + PARALLAX */}
        <section className="pm-product-hero" aria-labelledby="product-hero-title">
          {config.heroImage && (
            <div
              ref={heroBgRef}
              className="pm-product-hero-media"
              aria-hidden="true"
            >
              <Image
                src={config.heroImage}
                alt={config.heroImageAlt || config.title}
                fill
                priority
                sizes="100vw"
                className="pm-product-hero-img"
              />
            </div>
          )}
          <div className="pm-product-hero-scrim" aria-hidden="true" />
          <div className="pm-hero-grid-bg" aria-hidden="true" />

          <div className="pm-container pm-product-hero-expanded">
            <Link
              href="/"
              className="pm-hero-back-btn"
              data-product-hero-reveal=""
            >
              <SolarIcon name="arrow-left-linear" size={15} />
              <span>Voltar e escolher outro projeto</span>
            </Link>

            <div className="pm-hero-pill" data-product-hero-reveal="">
              <span>{config.badge}</span>
            </div>

            <div id="product-hero-title">
              <SplitHeading
                as="h1"
                mode="hero"
                className="pm-product-hero-title"
                text={config.title}
              />
            </div>

            <p className="pm-product-hero-lead" data-product-hero-reveal="">
              {config.lead}
            </p>

            <div
              className="pm-hero-actions pm-product-hero-actions"
              data-product-hero-reveal=""
            >
              <button
                type="button"
                className="pm-btn pm-btn-light"
                onClick={() => setWaModalOpen(true)}
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>Escolher opção no WhatsApp</span>
                <SolarIcon name="arrow-right-up-linear" size={17} />
              </button>

              <a
                href="#opcoes"
                className="pm-btn pm-btn-outline-dark"
                onClick={(e) => handleAnchor(e, '#opcoes')}
              >
                <span>Ver valores e entregáveis</span>
                <SolarIcon name="arrow-right-linear" size={18} />
              </a>

              <a href={SIMULATOR_URL} className="pm-btn pm-btn-outline-dark">
                <SolarIcon name="calculator-minimalistic-linear" size={18} />
                <span>Simular orçamento</span>
              </a>
            </div>

            <div
              className="pm-product-hero-specs"
              aria-label="Destaques do projeto"
            >
              {config.highlights.map((item) => (
                <div
                  key={item}
                  className="pm-product-hero-spec"
                  data-product-hero-spec=""
                >
                  <SolarIcon name="check-circle-linear" size={18} />
                  <span>{item}</span>
                </div>
              ))}
              <div className="pm-product-hero-spec" data-product-hero-spec="">
                <SolarIcon name="shield-check-linear" size={18} />
                <span>Domínio .com.br e hospedagem no seu nome</span>
              </div>
            </div>
          </div>
        </section>

        {/* VÍDEO MOTION DO PRODUTO (QUANDO DISPONÍVEL) */}
        {config.demoVideo && (
          <section
            id="demonstracao"
            className="pm-section pm-section-obsidian surface-obsidian"
            aria-labelledby="heading-product-video"
          >
            <div className="pm-container">
              <div className="pm-section-header">
                <div id="heading-product-video">
                  <SplitHeading
                    as="h2"
                    className="pm-section-title"
                    text={config.demoVideo.title}
                  />
                </div>
                <p className="pm-section-summary">
                  {config.demoVideo.subtitle}
                </p>
              </div>

              <div className="pm-product-video-shell">
                <video
                  className="pm-product-video-el"
                  src={config.demoVideo.src}
                  poster={config.demoVideo.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                />
              </div>
            </div>
          </section>
        )}

        {/* OPÇÕES E PREÇOS DO PRODUTO */}
        <section
          id="opcoes"
          className="pm-section pm-section-white"
          aria-labelledby="heading-product-options"
        >
          <div className="pm-container">
            <div className="pm-section-header">
              <div id="heading-product-options">
                <SplitHeading
                  as="h2"
                  className="pm-section-title"
                  text={config.optionsTitle}
                />
              </div>
              <p className="pm-section-summary">{config.optionsSubtitle}</p>
            </div>

            <div className="pm-pricing-grid pm-pricing-grid--two">
              {config.cards.map((card) => (
                <article
                  key={card.id}
                  data-anim-tier=""
                  className={`pm-tier${
                    card.featured ? ' pm-tier-featured surface-cobalt' : ''
                  }`}
                >
                  <div className="pm-tier-top">
                    <div className="pm-tier-meta-row">
                      <span className="pm-tier-tag">{card.tag}</span>
                    </div>

                    <h3>{card.name}</h3>

                    <div className="pm-tier-price-row">
                      <span className="pm-tier-price tabular">{card.price}</span>
                    </div>

                    <p className="pm-tier-billing">{card.billing}</p>
                    <p className="pm-tier-desc">{card.description}</p>

                    <ul className="pm-tier-list">
                      {card.items.map((line) => (
                        <li key={line}>
                          <span className="pm-tier-check" aria-hidden="true">
                            <SolarIcon name="check-read-linear" size={18} />
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildWhatsAppUrl(card.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`pm-btn ${
                      card.featured ? 'pm-btn-light' : 'pm-btn-cobalt'
                    }`}
                    style={{ width: '100%' }}
                  >
                    <SolarIcon name="chat-round-dots-linear" size={18} />
                    <span>{card.ctaLabel}</span>
                    <SolarIcon name="arrow-right-up-linear" size={17} />
                  </a>
                </article>
              ))}
            </div>

            <div className="pm-pricing-rules">
              <p>
                <strong>Condições abertas:</strong> pagamento 50/50 após aprovar
                a prévia visual ou integral, contrato e Nota Fiscal opcionais,
                domínio .com.br e hospedagem no Netlify ou Cloudflare no seu
                nome. O código-fonte é propriedade da PageMaster, licenciado em
                contrato para uso do seu negócio.
              </p>
              <div className="pm-cta-band-actions">
                <a href={SIMULATOR_URL} className="pm-btn pm-btn-outline-light">
                  <SolarIcon name="calculator-minimalistic-linear" size={18} />
                  <span>Abrir simulador</span>
                </a>
                <button
                  type="button"
                  className="pm-btn pm-btn-wa-light"
                  onClick={() => setWaModalOpen(true)}
                >
                  <SolarIcon name="chat-round-dots-linear" size={18} />
                  <span>Falar no WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA COM BARRA DE PROGRESSO ANIMADA */}
        <section
          id="como-funciona"
          className="pm-section pm-section-ice"
          aria-labelledby="heading-product-process"
        >
          <div className="pm-container">
            <div className="pm-section-header">
              <div id="heading-product-process">
                <SplitHeading
                  as="h2"
                  className="pm-section-title"
                  text="Do áudio no WhatsApp até o projeto no ar."
                />
              </div>
              <p className="pm-section-summary">
                Você fala direto comigo, sem reuniões longas. Explica o que
                vende, revisa a prévia visual e coloca o projeto no ar em poucos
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
                  data-anim-step=""
                  className="pm-step-row"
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

        {/* EXEMPLOS REAIS DA CATEGORIA */}
        <section
          id="exemplos"
          className="pm-section pm-section-obsidian surface-obsidian"
          aria-labelledby="heading-product-portfolio"
        >
          <div className="pm-container">
            <div className="pm-section-header">
              <div id="heading-product-portfolio">
                <SplitHeading
                  as="h2"
                  className="pm-section-title"
                  text="Projetos reais publicados para você testar agora."
                />
              </div>
              <p className="pm-section-summary">
                Clique em qualquer projeto abaixo para abrir o site real do
                cliente e conferir a velocidade no seu celular.
              </p>
            </div>

            <div className="pm-portfolio-grid">
              {pageProjects.map((project) => (
                <a
                  key={project.id}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-anim-project=""
                  className={`pm-project-item${
                    pageProjects.length === 2 ? ' is-featured' : ''
                  }`}
                  aria-label={`Abrir site publicado: ${project.title}`}
                >
                  <div className="pm-project-media">
                    <div className="pm-project-img-wrap">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="pm-project-img-inner"
                        style={{ objectPosition: project.focalPosition }}
                      />
                    </div>
                  </div>

                  <div className="pm-project-body">
                    <div>
                      <div className="pm-project-meta">
                        <span>{project.categoryLabel}</span>
                        <span>{project.segment}</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>

                    <div className="pm-project-footer">
                      <span className="pm-project-domain">{project.domain}</span>
                      <span className="pm-project-arrow">
                        <span>Abrir site</span>
                        <SolarIcon name="arrow-right-up-linear" size={16} />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* GARANTIAS */}
        <section
          className="pm-section pm-section-ice"
          aria-labelledby="heading-product-guarantees"
        >
          <div className="pm-container">
            <div className="pm-section-header">
              <div id="heading-product-guarantees">
                <SplitHeading
                  as="h2"
                  className="pm-section-title"
                  text="Regras claras antes de fechar."
                />
              </div>
              <p className="pm-section-summary">
                Sem letras miúdas: você sabe exatamente como paga, o que fica no
                seu nome e quanto custa qualquer ajuste futuro.
              </p>
            </div>

            <div className="pm-guarantees-ledger">
              {guarantees.map((item) => (
                <article
                  key={item.title}
                  data-anim-guarantee=""
                  className="pm-guarantee-cell"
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
          </div>
        </section>

        {/* FAQ DO PRODUTO */}
        <section
          id="duvidas"
          className="pm-section pm-section-white"
          aria-labelledby="heading-product-faq"
        >
          <div className="pm-container pm-faq-layout">
            <div className="pm-faq-aside">
              <div id="heading-product-faq">
                <SplitHeading
                  as="h2"
                  className="pm-section-title"
                  text="Dúvidas frequentes antes de começar."
                />
              </div>
              <p>
                Se ainda ficou qualquer pergunta sobre prazo, pagamento ou
                funcionamento, clique abaixo para escolher sua opção e falar
                direto comigo no WhatsApp.
              </p>
              <div className="pm-faq-aside-actions">
                <button
                  type="button"
                  className="pm-btn pm-btn-wa-light"
                  onClick={() => setWaModalOpen(true)}
                >
                  <SolarIcon name="chat-round-dots-linear" size={18} />
                  <span>Escolher opção no WhatsApp</span>
                </button>
                <Link href="/site" className="pm-btn pm-btn-outline-light">
                  <span>Ver todos os serviços</span>
                </Link>
              </div>
            </div>

            <div className="pm-faq-list">
              {pageFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    data-anim-faq=""
                    className={`pm-faq-item${isOpen ? ' is-open' : ''}`}
                  >
                    <h3>
                      <button
                        type="button"
                        className="pm-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      >
                        <span>{item.question}</span>
                        <span className="pm-faq-icon" aria-hidden="true">
                          <SolarIcon name="alt-arrow-down-linear" size={18} />
                        </span>
                      </button>
                    </h3>
                    <div className="pm-faq-panel">
                      <div className="pm-faq-panel-inner">
                        <p className="pm-faq-answer">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="pm-section pm-product-final-cta">
          <div className="pm-container pm-product-final-inner">
            <div>
              <h2>Pronto para colocar seu projeto no ar?</h2>
              <p>
                Clique no botão ao lado, escolha qual das opções faz mais
                sentido e já envie a mensagem pronta no meu WhatsApp.
              </p>
            </div>
            <div className="pm-cta-band-actions">
              <button
                type="button"
                className="pm-btn pm-btn-light"
                onClick={() => setWaModalOpen(true)}
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>Fechar no WhatsApp</span>
                <SolarIcon name="arrow-right-up-linear" size={17} />
              </button>
              <Link href="/" className="pm-btn pm-btn-outline-dark">
                <span>Trocar tipo de projeto</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter mode="home" />
      <WhatsAppFloat onOpenWhatsApp={() => setWaModalOpen(true)} />
      <WhatsAppPickerModal
        isOpen={waModalOpen}
        activeFocus={config.focusId}
        onClose={() => setWaModalOpen(false)}
      />
    </div>
  );
}
