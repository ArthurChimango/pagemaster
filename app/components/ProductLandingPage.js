'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import MasterFrame from './MasterFrame';
import SolarIcon from './SolarIcon';
import WhatsAppFloat from './WhatsAppFloat';
import WhatsAppPickerModal from './WhatsAppPickerModal';
import {
  SIMULATOR_URL,
  buildWhatsAppUrl,
  guarantees,
} from '../lib/siteData';
import {
  getProductPageFaqs,
  getProductPageProjects,
} from '../lib/productPagesData';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Entendemos',
    desc: 'Você explica o negócio em um áudio rápido no WhatsApp e definimos o objetivo.',
  },
  {
    number: '02',
    title: 'Estruturamos',
    desc: 'Planejamos a estrutura da página, fluxos de contato e prévia visual.',
  },
  {
    number: '03',
    title: 'Construímos',
    desc: 'Desenvolvemos com código limpo em HTML ou Next.js e você escolhe pagar 50/50 ou integral.',
  },
  {
    number: '04',
    title: 'Entregamos',
    desc: 'Publicamos no Netlify ou Cloudflare no seu nome, com 30 dias de suporte.',
  },
];

export default function ProductLandingPage({ config }) {
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const pageProjects = getProductPageProjects(config.projectIds);
  const pageFaqs = getProductPageFaqs(config.faqIndices);

  return (
    <div className="pm-ds-page">
      <SiteHeader mode="product" onOpenWhatsApp={() => setWaModalOpen(true)} />

      <main id="conteudo-principal">
        {/* HERO COM BANNER DE IMAGEM DE FUNDO DO PRODUTO (MANTIDO NO DESIGN SYSTEM) */}
        <section
          className="pm-ds-product-banner-hero"
          aria-labelledby="product-hero-title"
        >
          {config.heroImage && (
            <div className="pm-ds-product-banner-media" aria-hidden="true">
              <Image
                src={config.heroImage}
                alt={config.heroImageAlt || config.title}
                fill
                priority
                sizes="100vw"
                className="pm-ds-product-banner-img"
              />
            </div>
          )}
          <div className="pm-ds-product-banner-scrim" aria-hidden="true" />

          <div className="pm-container pm-ds-product-banner-inner">
            <Link href="/" className="pm-ds-back-link-dark">
              <SolarIcon name="arrow-left-linear" size={15} />
              <span>Voltar para todos os produtos</span>
            </Link>

            <span className="pm-ds-label-on-dark">{config.badge}</span>

            <h1 id="product-hero-title" className="pm-ds-h1-on-dark">
              {config.title}
            </h1>

            <p className="pm-ds-lead-on-dark">{config.lead}</p>

            <div className="pm-ds-hero-actions">
              <button
                type="button"
                className="pm-ds-btn pm-ds-btn-on-dark"
                onClick={() => setWaModalOpen(true)}
              >
                <span>Solicitar proposta no WhatsApp</span>
                <SolarIcon name="arrow-right-linear" size={17} />
              </button>

              <a
                href="#opcoes"
                className="pm-ds-btn pm-ds-btn-outline-on-dark"
              >
                <span>Ver valores e entregáveis</span>
              </a>

              <a
                href={SIMULATOR_URL}
                className="pm-ds-btn pm-ds-btn-outline-on-dark"
              >
                <SolarIcon name="calculator-minimalistic-linear" size={17} />
                <span>Simular orçamento</span>
              </a>
            </div>

            <div className="pm-ds-banner-facts" aria-label="Destaques da entrega">
              {config.highlights.map((item) => (
                <span key={item}>
                  <SolarIcon name="check-circle-linear" size={16} />
                  <span>{item}</span>
                </span>
              ))}
              <span>
                <SolarIcon name="shield-check-linear" size={16} />
                <span>Domínio .com.br e hospedagem no seu nome</span>
              </span>
            </div>
          </div>
        </section>

        {/* VÍDEO MOTION DO PRODUTO (QUANDO DISPONÍVEL — ex.: /filtro-whatsapp) */}
        {config.demoVideo && (
          <section
            id="demonstracao"
            className="pm-ds-section pm-ds-surface-pure"
            aria-labelledby="heading-product-video"
          >
            <div className="pm-container">
              <div className="pm-ds-section-head">
                <div>
                  <span className="pm-ds-label">DEMONSTRAÇÃO</span>
                  <h2 id="heading-product-video" className="pm-ds-h2">
                    {config.demoVideo.title}
                  </h2>
                </div>
                <p className="pm-ds-section-sub">{config.demoVideo.subtitle}</p>
              </div>

              <MasterFrame tone="blue" size="sm" className="pm-ds-video-frame">
                <div className="pm-ds-video-shell">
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
              </MasterFrame>
            </div>
          </section>
        )}

        {/* OPÇÕES E VALORES */}
        <section
          id="opcoes"
          className="pm-ds-section pm-ds-surface-white"
          aria-labelledby="heading-product-options"
        >
          <div className="pm-container">
            <div className="pm-ds-section-head">
              <div>
                <span className="pm-ds-label">VALORES E ENTREGÁVEIS</span>
                <h2 id="heading-product-options" className="pm-ds-h2">
                  {config.optionsTitle}
                </h2>
              </div>
              <p className="pm-ds-section-sub">{config.optionsSubtitle}</p>
            </div>

            <div className="pm-ds-pricing-grid">
              {config.cards.map((card) => (
                <article
                  key={card.id}
                  className={`pm-ds-tier${card.featured ? ' is-featured' : ''}`}
                >
                  <div className="pm-ds-tier-top">
                    <span className="pm-ds-tier-tag">{card.tag}</span>
                    <h3>{card.name}</h3>
                    <div className="pm-ds-tier-price tabular">{card.price}</div>
                    <p className="pm-ds-tier-billing">{card.billing}</p>
                    <p className="pm-ds-tier-desc">{card.description}</p>

                    <ul className="pm-ds-tier-list">
                      {card.items.map((line) => (
                        <li key={line}>
                          <SolarIcon name="check-read-linear" size={17} />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildWhatsAppUrl(card.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`pm-ds-btn ${
                      card.featured ? 'pm-ds-btn-on-dark' : 'pm-ds-btn-primary'
                    }`}
                    style={{ width: '100%' }}
                  >
                    <span>{card.ctaLabel}</span>
                    <SolarIcon name="arrow-right-linear" size={17} />
                  </a>
                </article>
              ))}
            </div>

            <div className="pm-ds-rules-strip">
              <p>
                <strong>Condições abertas:</strong> pagamento 50/50 após aprovar
                a prévia visual ou integral, contrato e Nota Fiscal opcionais,
                domínio .com.br e hospedagem no Netlify ou Cloudflare no seu
                nome. O código-fonte é propriedade da Page Master, licenciado em
                contrato para uso do seu negócio.
              </p>
              <div className="pm-ds-rules-actions">
                <a href={SIMULATOR_URL} className="pm-ds-btn pm-ds-btn-secondary pm-ds-btn-sm">
                  <span>Abrir simulador</span>
                </a>
                <button
                  type="button"
                  className="pm-ds-btn pm-ds-btn-primary pm-ds-btn-sm"
                  onClick={() => setWaModalOpen(true)}
                >
                  <span>Falar no WhatsApp</span>
                  <SolarIcon name="arrow-right-linear" size={15} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA (4 PASSOS OFICIAIS) */}
        <section
          id="como-funciona"
          className="pm-ds-section pm-ds-surface-pure"
          aria-labelledby="heading-product-process"
        >
          <div className="pm-container">
            <div className="pm-ds-section-head">
              <div>
                <span className="pm-ds-label">PROCESSO</span>
                <h2 id="heading-product-process" className="pm-ds-h2">
                  Método direto, do briefing à publicação.
                </h2>
              </div>
              <p className="pm-ds-section-sub">
                Você acompanha a prévia visual e só quita o restante quando
                tudo estiver aprovado e no ar.
              </p>
            </div>

            <div className="pm-ds-process-grid">
              {PROCESS_STEPS.map((step) => (
                <article key={step.number} className="pm-ds-process-card">
                  <span className="pm-ds-process-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJETOS REAIS DA CATEGORIA */}
        <section
          id="exemplos"
          className="pm-ds-section pm-ds-surface-white"
          aria-labelledby="heading-product-portfolio"
        >
          <div className="pm-container">
            <div className="pm-ds-section-head">
              <div>
                <span className="pm-ds-label">PROJETOS REAIS</span>
                <h2 id="heading-product-portfolio" className="pm-ds-h2">
                  Cases publicados para testar agora.
                </h2>
              </div>
              <Link href="/portfolio" className="pm-ds-inline-link">
                <span>Ver portfólio completo</span>
                <SolarIcon name="arrow-right-linear" size={16} />
              </Link>
            </div>

            <div className="pm-ds-cases-grid">
              {pageProjects.map((project, idx) => (
                <article key={project.id} className="pm-ds-case-card">
                  <div className="pm-ds-case-media">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 900px) 100vw, 420px"
                      className="pm-ds-case-img"
                      style={{ objectPosition: project.focalPosition }}
                    />
                  </div>
                  <div className="pm-ds-case-body">
                    <div className="pm-ds-case-meta">
                      <span className="pm-ds-case-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="pm-ds-case-seg">
                        {project.categoryLabel} · {project.segment}
                      </span>
                    </div>
                    <h3 className="pm-ds-case-title">{project.title}</h3>
                    <p className="pm-ds-case-simple-desc">
                      {project.description}
                    </p>
                    <div className="pm-ds-case-footer">
                      <span className="pm-ds-case-domain">{project.domain}</span>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pm-ds-case-link"
                      >
                        <span>Abrir site</span>
                        <SolarIcon name="arrow-right-up-linear" size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GARANTIAS */}
        <section
          className="pm-ds-section pm-ds-surface-pure"
          aria-labelledby="heading-product-guarantees"
        >
          <div className="pm-container">
            <div className="pm-ds-section-head">
              <div>
                <span className="pm-ds-label">SEGURANÇA E TRANSPARÊNCIA</span>
                <h2 id="heading-product-guarantees" className="pm-ds-h2">
                  Regras claras antes de contratar.
                </h2>
              </div>
            </div>

            <div className="pm-ds-rules-grid pm-ds-rules-grid-4">
              {guarantees.map((item) => (
                <article key={item.title} className="pm-ds-rule-card">
                  <span className="pm-ds-rule-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="duvidas"
          className="pm-ds-section pm-ds-surface-white"
          aria-labelledby="heading-product-faq"
        >
          <div className="pm-container pm-faq-layout">
            <div className="pm-faq-aside">
              <span className="pm-ds-label">DÚVIDAS FREQUENTES</span>
              <h2 id="heading-product-faq" className="pm-ds-h2">
                Respostas diretas antes de começar.
              </h2>
              <p>
                Ficou alguma dúvida sobre prazo, pagamento ou tecnologia? Clique
                abaixo para escolher a opção e falar direto no WhatsApp.
              </p>
              <div className="pm-faq-aside-actions">
                <button
                  type="button"
                  className="pm-ds-btn pm-ds-btn-primary"
                  onClick={() => setWaModalOpen(true)}
                >
                  <span>Escolher opção no WhatsApp</span>
                  <SolarIcon name="arrow-right-linear" size={17} />
                </button>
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

        {/* CTA FINAL EM AZUL PROFUNDO #082B66 */}
        <section className="pm-ds-section pm-ds-surface-pure">
          <div className="pm-container">
            <div className="pm-ds-cta-banner">
              <div className="pm-ds-cta-copy">
                <span className="pm-ds-cta-label">DIGITAL QUE TRABALHA.</span>
                <h2 className="pm-ds-cta-title">
                  Pronto para colocar seu projeto no ar?
                </h2>
                <p className="pm-ds-cta-sub">
                  Escolha sua opção agora e envie a mensagem pronta direto para
                  o meu WhatsApp.
                </p>
              </div>
              <div className="pm-ds-cta-actions">
                <button
                  type="button"
                  className="pm-ds-btn pm-ds-btn-on-dark"
                  onClick={() => setWaModalOpen(true)}
                >
                  <span>Fale conosco</span>
                  <SolarIcon name="arrow-right-linear" size={17} />
                </button>
                <Link href="/" className="pm-ds-btn pm-ds-btn-outline-on-dark">
                  <span>Voltar ao início</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFloat onOpenWhatsApp={() => setWaModalOpen(true)} />
      <WhatsAppPickerModal
        isOpen={waModalOpen}
        activeFocus={config.focusId}
        onClose={() => setWaModalOpen(false)}
      />
    </div>
  );
}
