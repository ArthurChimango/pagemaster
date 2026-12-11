'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SolarIcon from './SolarIcon';
import SiteFooter from './SiteFooter';
import WhatsAppFloat from './WhatsAppFloat';
import WhatsAppPickerModal from './WhatsAppPickerModal';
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

const GUARANTEE_ICONS = {
  wallet: 'wallet-money-linear',
  document: 'document-text-linear',
  shield: 'shield-check-linear',
  clock: 'clock-circle-linear',
};

export default function ProductLandingPage({ config }) {
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [phoneIndex, setPhoneIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const pageProjects = getProductPageProjects(config.projectIds);
  const pageFaqs = getProductPageFaqs(config.faqIndices);
  const activeSite = pageProjects[phoneIndex % pageProjects.length];

  const handlePrevPhone = () => {
    setPhoneIndex(
      (prev) => (prev - 1 + pageProjects.length) % pageProjects.length
    );
  };

  const handleNextPhone = () => {
    setPhoneIndex((prev) => (prev + 1) % pageProjects.length);
  };

  return (
    <div className={`pm-product-page pm-theme-${config.theme}`}>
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
            <a href="#opcoes" className="pm-nav-link">
              Opções e preços
            </a>
            <a href="#como-funciona" className="pm-nav-link">
              Como funciona
            </a>
            <a href="#exemplos" className="pm-nav-link">
              Exemplos reais
            </a>
            <a href="#duvidas" className="pm-nav-link">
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
      </header>

      <main id="conteudo-principal">
        {/* HERO PERSONALIZADO DO PRODUTO */}
        <section className="pm-product-hero" aria-labelledby="product-hero-title">
          <div className="pm-hero-grid-bg" aria-hidden="true" />
          <div className="pm-hero-glow" aria-hidden="true" />

          <div className="pm-container pm-product-hero-grid">
            <div className="pm-product-hero-copy">
              <Link href="/" className="pm-hero-back-btn">
                <SolarIcon name="arrow-left-linear" size={15} />
                <span>Voltar e escolher outro projeto</span>
              </Link>

              <div className="pm-hero-pill">
                <span>{config.badge}</span>
              </div>

              <h1 id="product-hero-title" className="pm-hero-title">
                {config.title}
              </h1>

              <p className="pm-hero-lead">{config.lead}</p>

              <div className="pm-product-highlights">
                {config.highlights.map((item) => (
                  <span key={item} className="pm-product-highlight-chip">
                    <SolarIcon name="check-circle-linear" size={15} />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              <div className="pm-hero-actions">
                <button
                  type="button"
                  className="pm-btn pm-btn-light"
                  onClick={() => setWaModalOpen(true)}
                >
                  <SolarIcon name="chat-round-dots-linear" size={18} />
                  <span>Escolher opção no WhatsApp</span>
                  <SolarIcon name="arrow-right-up-linear" size={17} />
                </button>

                <a href="#opcoes" className="pm-btn pm-btn-outline-dark">
                  <span>Ver valores e entregáveis</span>
                  <SolarIcon name="arrow-right-linear" size={18} />
                </a>
              </div>
            </div>

            {activeSite && (
              <div className="pm-phone-showcase">
                <div
                  className="pm-phone-device"
                  aria-label="Exemplo real no celular"
                >
                  <div className="pm-phone-screen">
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

                    <div className="pm-phone-browser-bar">
                      <span className="pm-phone-url">{activeSite.domain}</span>
                      <span className="pm-phone-counter tabular">
                        {(phoneIndex % pageProjects.length) + 1}/
                        {pageProjects.length}
                      </span>
                    </div>

                    <div className="pm-phone-viewport">
                      <a
                        href={activeSite.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pm-phone-slide is-active"
                        aria-label={`Abrir site real: ${activeSite.title}`}
                      >
                        <Image
                          src={activeSite.mobilePreview || activeSite.image}
                          alt={`Prévia no celular do site ${activeSite.title}`}
                          fill
                          priority
                          sizes="310px"
                          className="pm-phone-slide-img"
                          style={{ objectPosition: 'center top' }}
                        />
                      </a>
                    </div>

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

                    <div className="pm-phone-home-bar" aria-hidden="true" />
                  </div>
                </div>

                {pageProjects.length > 1 && (
                  <div
                    className="pm-phone-controls"
                    role="group"
                    aria-label="Navegar pelos exemplos no celular"
                  >
                    <button
                      type="button"
                      className="pm-phone-nav-btn"
                      onClick={handlePrevPhone}
                      aria-label="Exemplo anterior"
                    >
                      <SolarIcon name="arrow-left-linear" size={16} />
                    </button>
                    <div className="pm-phone-dots">
                      {pageProjects.map((site, idx) => (
                        <button
                          key={site.id}
                          type="button"
                          aria-label={`Ver ${site.title}`}
                          className={`pm-phone-dot${
                            idx === phoneIndex % pageProjects.length
                              ? ' is-active'
                              : ''
                          }`}
                          onClick={() => setPhoneIndex(idx)}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      className="pm-phone-nav-btn"
                      onClick={handleNextPhone}
                      aria-label="Próximo exemplo"
                    >
                      <SolarIcon name="arrow-right-linear" size={16} />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* OPÇÕES E PREÇOS DO PRODUTO */}
        <section
          id="opcoes"
          className="pm-section pm-section-white"
          aria-labelledby="heading-product-options"
        >
          <div className="pm-container">
            <div className="pm-section-header">
              <h2 id="heading-product-options" className="pm-section-title">
                {config.optionsTitle}
              </h2>
              <p className="pm-section-summary">{config.optionsSubtitle}</p>
            </div>

            <div className="pm-pricing-grid pm-pricing-grid--two">
              {config.cards.map((card) => (
                <article
                  key={card.id}
                  className={`pm-tier${
                    card.featured ? ' pm-tier-featured pm-product-tier-accent' : ''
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

        {/* COMO FUNCIONA (100% VISÍVEL SEM SCROLLTRIGGER) */}
        <section
          id="como-funciona"
          className="pm-section pm-section-ice"
          aria-labelledby="heading-product-process"
        >
          <div className="pm-container">
            <div className="pm-section-header">
              <h2 id="heading-product-process" className="pm-section-title">
                Do áudio no WhatsApp até o projeto no ar.
              </h2>
              <p className="pm-section-summary">
                Você fala direto comigo, sem reuniões longas. Explica o que
                vende, revisa a prévia visual e coloca o projeto no ar em poucos
                dias úteis.
              </p>
            </div>

            <div className="pm-process-ledger">
              {steps.map((step) => (
                <article key={step.number} className="pm-step-row">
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
              <h2 id="heading-product-portfolio" className="pm-section-title">
                Projetos reais publicados para você testar agora.
              </h2>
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
              <h2 id="heading-product-guarantees" className="pm-section-title">
                Regras claras antes de fechar.
              </h2>
              <p className="pm-section-summary">
                Sem letras miúdas: você sabe exatamente como paga, o que fica no
                seu nome e quanto custa qualquer ajuste futuro.
              </p>
            </div>

            <div className="pm-guarantees-ledger">
              {guarantees.map((item) => (
                <article key={item.title} className="pm-guarantee-cell">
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
              <h2 id="heading-product-faq" className="pm-section-title">
                Dúvidas frequentes antes de começar.
              </h2>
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
