'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import SolarIcon from './SolarIcon';
import WhatsAppFloat from './WhatsAppFloat';
import WhatsAppPickerModal from './WhatsAppPickerModal';
import { useSmoothScroll } from './SmoothScrollProvider';
import { SIMULATOR_URL, productFocusOptions } from '../lib/siteData';

const OUTDOOR_BANNERS = [
  {
    id: 'solucoes-whatsapp',
    kicker: 'ARQUITETURA DIGITAL PARA NEGÓCIOS',
    title: 'Soluções digitais para vender mais no WhatsApp',
    subtitle: 'Landing Pages · Catálogos · Sites · Sistemas Web',
    badgeIcon: 'calendar-linear',
    badgeText: 'Pronto em 5 a 10 dias',
    floatTag: 'Digital que trabalha',
    image: '/assets/images/banner-1-solucoes.jpg',
    imageAlt: 'Empresária segurando celular com atendimento Page Master',
    imagePosition: 'center 22%',
    href: '#solucoes',
    isAnchor: true,
  },
  {
    id: 'pagamento-sem-risco',
    kicker: 'PAGAMENTO SEM RISCO',
    title: 'Pague 50% só depois de aprovar a prévia visual',
    subtitle: 'Sem mensalidade obrigatória · Domínio .com.br no seu nome',
    badgeIcon: 'wallet-money-linear',
    badgeText: 'A partir de R$ 490',
    floatTag: 'Prévia visual aprovada',
    image: '/assets/images/banner-2-previa.jpg',
    imageAlt: 'Empresário aprovando prévia do site no notebook',
    imagePosition: 'center 22%',
    href: '/landing-page',
    isAnchor: false,
  },
  {
    id: 'loja-sem-comissao',
    kicker: 'LOJA ONLINE · ZERO COMISSÃO',
    title: 'Sua loja online com painel próprio e 0% de comissão',
    subtitle: 'Pedidos no WhatsApp (R$ 950) ou PIX e cartão no site (R$ 1.300)',
    badgeIcon: 'shop-2-linear',
    badgeText: 'Painel Admin incluso',
    floatTag: 'Gerencie tudo no painel',
    image: '/assets/images/banner-3-loja.jpg',
    imageAlt: 'Lojista gerenciando loja online no tablet ao lado de embalagens',
    imagePosition: 'center 20%',
    href: '/loja-online',
    isAnchor: false,
  },
  {
    id: 'filtro-whatsapp',
    kicker: 'NOVO · LANDING PAGE + TRIAGEM',
    title: 'Pare de atender curioso no WhatsApp todo dia',
    subtitle: 'Landing page completa + filtro de serviço, valor e prazo (R$ 690)',
    badgeIcon: 'tuning-square-2-linear',
    badgeText: 'Ver Filtro WhatsApp',
    floatTag: 'Ficha pronta no WhatsApp',
    image: '/assets/images/banner-4-filtro.jpg',
    imageAlt: 'Empresário com celular e notebook atendendo leads qualificados',
    imagePosition: 'center 20%',
    href: '/filtro-whatsapp',
    isAnchor: false,
  },
];

const NEED_PILLARS = [
  {
    icon: 'shop-2-linear',
    title: 'Vender',
    desc: 'Sites, landing pages, catálogos e páginas comerciais.',
    href: '/landing-page',
  },
  {
    icon: 'calendar-linear',
    title: 'Agendar',
    desc: 'Agenda online, reservas e sistemas de agendamento.',
    href: '/site-sistema',
  },
  {
    icon: 'document-text-linear',
    title: 'Apresentar',
    desc: 'Sites institucionais, portfólios e catálogos.',
    href: '/site-sistema',
  },
  {
    icon: 'tuning-square-2-linear',
    title: 'Automatizar',
    desc: 'Processos, pedidos, simuladores, fluxos e integrações.',
    href: '/filtro-whatsapp',
  },
  {
    icon: 'layers-linear',
    title: 'Sob medida',
    desc: 'Sistemas personalizados para necessidades específicas.',
    href: '/loja-online',
  },
];

const STORE_VITRINE_META = {
  lp: {
    image: '/assets/images/card-lp.png',
    imageAlt: 'Landing Page profissional Page Master com luz neon azul',
    badge: 'MAIS VENDIDO',
    timing: '5 a 7 dias úteis',
    category: '01 · TRÁFEGO PAGO · ANÚNCIOS',
    priceMain: 'R$ 490',
    priceAlt: 'HTML R$ 490 · Next.js R$ 790',
    installment: 'Pagamento único · 50/50 após a prévia',
    specs: [
      'Abertura rápida no 4G para Google e Meta Ads',
      'Pixel Meta, GTM e cliques no WhatsApp medidos',
      'Sem mensalidade · hospedagem na sua conta',
    ],
  },
  filtro: {
    image: '/assets/images/card-filtro.png',
    imageAlt: 'Page Master Filtro WhatsApp com empresário segurando celular e luz neon azul',
    badge: 'NOVIDADE · DESTAQUE',
    timing: 'Até 7 dias úteis',
    category: '02 · LANDING PAGE + FILTRO',
    priceMain: 'R$ 690',
    priceAlt: 'Base R$ 690 · Pro R$ 990',
    installment: 'Pagamento único · 50/50 após a prévia',
    specs: [
      'Landing page completa + filtro no botão de contato',
      'Cliente escolhe serviço, vê valor e informa prazo',
      'Versão Pro inclui Painel Admin + Placar ao vivo',
    ],
  },
  loja: {
    image: '/assets/images/card-loja.png',
    imageAlt: 'Loja Online Page Master com painel próprio e 0% de comissão',
    badge: 'ZERO COMISSÃO',
    timing: 'Painel Admin incluso',
    category: '03 · LOJA ONLINE · CATÁLOGO',
    priceMain: 'R$ 950',
    priceAlt: 'WhatsApp R$ 950 · PIX/Cartão R$ 1.300',
    installment: 'Pagamento único · 0% de taxa por venda',
    specs: [
      'Painel admin para cadastrar, editar e pausar itens',
      'Venda no WhatsApp ou com checkout PIX e cartão',
      '1º ano de domínio .com.br no seu nome',
    ],
  },
  institucional: {
    image: '/assets/images/card-sistema.png',
    imageAlt: 'Site institucional e sistema web sob medida Page Master',
    badge: 'SOB MEDIDA',
    timing: 'Até 10 dias úteis',
    category: '04 · EMPRESAS · SISTEMAS WEB',
    priceMain: 'R$ 1.190',
    priceAlt: 'Site até 5 páginas ou Sistema 24h',
    installment: 'Pagamento único · Contrato e NF opcionais',
    specs: [
      'Site institucional em Next.js com SEO local',
      'Ou sistema de agendamento 24h / cardápio digital',
      'Entrega em até 10 dias úteis e 30 dias de suporte',
    ],
  },
};

export default function EntryGate() {
  const [bannerIndex, setBannerIndex] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);
  const [waModalOpen, setWaModalOpen] = useState(false);
  const { prefersReducedMotion, scrollTo } = useSmoothScroll();

  const activeBanner = OUTDOOR_BANNERS[bannerIndex];

  useEffect(() => {
    if (prefersReducedMotion || bannerPaused) return undefined;

    const timer = window.setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % OUTDOOR_BANNERS.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, bannerPaused]);

  const handlePrevBanner = () => {
    setBannerIndex(
      (prev) => (prev - 1 + OUTDOOR_BANNERS.length) % OUTDOOR_BANNERS.length
    );
  };

  const handleNextBanner = () => {
    setBannerIndex((prev) => (prev + 1) % OUTDOOR_BANNERS.length);
  };

  return (
    <div id="top" className="pm-ds-page">
      <SiteHeader mode="product" onOpenWhatsApp={() => setWaModalOpen(true)} />

      <main id="conteudo-principal">
        {/* 1. HERO FULL-BLEED COM OS 4 BANNERS EM MOTION (MANTIDOS) */}
        <section className="pm-outdoor-wrap" aria-label="Destaques Page Master">
          <div
            className={`pm-outdoor${bannerPaused ? ' is-paused' : ''}`}
            onMouseEnter={() => setBannerPaused(true)}
            onMouseLeave={() => setBannerPaused(false)}
            onFocusCapture={() => setBannerPaused(true)}
            onBlurCapture={() => setBannerPaused(false)}
          >
            <div
              className="pm-outdoor-media"
              key={`bg-${activeBanner.id}`}
              aria-hidden="true"
            >
              <Image
                src={activeBanner.image}
                alt={activeBanner.imageAlt}
                fill
                priority={bannerIndex === 0}
                sizes="100vw"
                className="pm-outdoor-photo"
                style={{ objectPosition: activeBanner.imagePosition }}
              />
            </div>

            <div className="pm-outdoor-scrim" aria-hidden="true" />
            <div className="pm-outdoor-sheen" aria-hidden="true" />

            <button
              type="button"
              className="pm-outdoor-arrow pm-outdoor-prev"
              onClick={handlePrevBanner}
              aria-label="Banner anterior"
            >
              <SolarIcon name="arrow-left-linear" size={20} />
            </button>

            <div className="pm-container pm-outdoor-container">
              <div className="pm-outdoor-slide" key={activeBanner.id}>
                <div className="pm-outdoor-copy">
                  <span className="pm-outdoor-kicker">
                    {activeBanner.kicker}
                  </span>
                  <h1 className="pm-outdoor-title">{activeBanner.title}</h1>
                  <span className="pm-outdoor-sub">{activeBanner.subtitle}</span>

                  <div className="pm-outdoor-cta-row">
                    {activeBanner.isAnchor ? (
                      <a
                        href={activeBanner.href}
                        className="pm-ds-btn pm-ds-btn-on-dark"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo(activeBanner.href);
                        }}
                      >
                        <SolarIcon name={activeBanner.badgeIcon} size={18} />
                        <span>{activeBanner.badgeText}</span>
                        <SolarIcon name="arrow-right-linear" size={16} />
                      </a>
                    ) : (
                      <Link
                        href={activeBanner.href}
                        className="pm-ds-btn pm-ds-btn-on-dark"
                      >
                        <SolarIcon name={activeBanner.badgeIcon} size={18} />
                        <span>{activeBanner.badgeText}</span>
                        <SolarIcon name="arrow-right-linear" size={16} />
                      </Link>
                    )}

                    <a
                      href="#produtos"
                      className="pm-ds-btn pm-ds-btn-outline-on-dark"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#produtos');
                      }}
                    >
                      <span>Ver produtos e preços</span>
                      <SolarIcon name="alt-arrow-down-linear" size={16} />
                    </a>
                  </div>
                </div>

                <div className="pm-outdoor-float-card" aria-hidden="true">
                  <span className="pm-outdoor-float-dot">✓</span>
                  <span>{activeBanner.floatTag}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="pm-outdoor-arrow pm-outdoor-next"
              onClick={handleNextBanner}
              aria-label="Próximo banner"
            >
              <SolarIcon name="arrow-right-linear" size={20} />
            </button>

            <div
              className="pm-outdoor-dots"
              role="tablist"
              aria-label="Selecionar banner"
            >
              {OUTDOOR_BANNERS.map((banner, idx) => (
                <button
                  key={banner.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === bannerIndex}
                  aria-label={`Ver banner: ${banner.title}`}
                  className={`pm-outdoor-dot${idx === bannerIndex ? ' is-active' : ''}`}
                  onClick={() => setBannerIndex(idx)}
                />
              ))}
            </div>

            <div className="pm-outdoor-progress" aria-hidden="true">
              <div
                key={`prog-${activeBanner.id}`}
                className="pm-outdoor-progress-fill"
              />
            </div>
          </div>
        </section>

        {/* 2. SOLUÇÕES DIGITAIS COM FOCO NO SEU RESULTADO (5 PILARES) */}
        <section
          id="solucoes"
          className="pm-ds-section pm-ds-surface-pure"
          aria-labelledby="heading-solucoes"
        >
          <div className="pm-container">
            <div className="pm-ds-section-head">
              <div>
                <span className="pm-ds-label">NOSSAS SOLUÇÕES</span>
                <h2 id="heading-solucoes" className="pm-ds-h2">
                  Soluções digitais com foco no seu resultado.
                </h2>
              </div>
              <p className="pm-ds-section-sub">
                Estruturas pensadas para a necessidade real do seu negócio, com
                preço aberto e sem mensalidade obrigatória.
              </p>
            </div>

            <div className="pm-ds-pillars-grid" style={{ marginBottom: 0 }}>
              {NEED_PILLARS.map((pillar) => (
                <Link
                  key={pillar.title}
                  href={pillar.href}
                  className="pm-ds-pillar-card"
                >
                  <span className="pm-ds-pillar-icon" aria-hidden="true">
                    <SolarIcon name={pillar.icon} size={20} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. VITRINE DIRETA DOS 4 PRODUTOS (CLICOU -> ABRE PÁGINA DETALHADA) */}
        <section
          id="produtos"
          className="pm-ds-section pm-ds-surface-white"
          aria-labelledby="heading-produtos"
        >
          <div className="pm-container">
            <div className="pm-ds-section-head">
              <div>
                <span className="pm-ds-label">ESCOLHA SEU PROJETO</span>
                <h2 id="heading-produtos" className="pm-ds-h2">
                  Clique no produto para ver todos os detalhes e valores.
                </h2>
              </div>
              <a href={SIMULATOR_URL} className="pm-ds-inline-link">
                <span>Simular orçamento online</span>
                <SolarIcon name="arrow-right-linear" size={16} />
              </a>
            </div>

            <div
              className="pm-ds-store-grid"
              role="list"
              aria-label="Produtos Page Master"
            >
              {productFocusOptions.map((item) => {
                const meta =
                  STORE_VITRINE_META[item.id] || STORE_VITRINE_META.lp;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    role="listitem"
                    className={`pm-ds-product-card${
                      item.id === 'filtro' ? ' is-featured' : ''
                    }`}
                  >
                    <div className="pm-ds-product-media">
                      <Image
                        src={meta.image}
                        alt={meta.imageAlt}
                        fill
                        sizes="(max-width: 860px) 100vw, 560px"
                        className="pm-ds-product-img"
                      />
                      <span
                        className="pm-ds-product-neon-glow"
                        aria-hidden="true"
                      />
                      <span
                        className="pm-ds-product-sheen"
                        aria-hidden="true"
                      />
                      <span className="pm-ds-product-badge">{meta.badge}</span>
                      <span className="pm-ds-product-timing">
                        <SolarIcon name="clock-circle-linear" size={13} />
                        <span>{meta.timing}</span>
                      </span>
                    </div>

                    <div className="pm-ds-product-body">
                      <span className="pm-ds-product-cat">{meta.category}</span>
                      <h3 className="pm-ds-product-title">{item.shortLabel}</h3>
                      <p className="pm-ds-product-desc">{item.shortDesc}</p>

                      <ul className="pm-ds-product-specs">
                        {meta.specs.map((spec) => (
                          <li key={spec}>
                            <SolarIcon name="check-circle-linear" size={16} />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pm-ds-product-footer">
                      <div className="pm-ds-product-price-block">
                        <span className="pm-ds-product-price-label">
                          A partir de
                        </span>
                        <div className="pm-ds-product-price-line">
                          <strong className="pm-ds-product-price tabular">
                            {meta.priceMain}
                          </strong>
                          <span className="pm-ds-product-price-pill">
                            {meta.priceAlt}
                          </span>
                        </div>
                        <span className="pm-ds-product-price-sub">
                          {meta.installment}
                        </span>
                      </div>

                      <span className="pm-ds-btn pm-ds-btn-primary pm-ds-btn-sm">
                        <span>Ver detalhes</span>
                        <SolarIcon name="arrow-right-linear" size={16} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFloat onOpenWhatsApp={() => setWaModalOpen(true)} />
      <WhatsAppPickerModal
        isOpen={waModalOpen}
        activeFocus="all"
        onClose={() => setWaModalOpen(false)}
      />
    </div>
  );
}
