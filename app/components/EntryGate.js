'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  BRAND_LOGOS,
  SIMULATOR_URL,
  WHATSAPP_URL,
  productFocusOptions,
  projects,
} from '../lib/siteData';

const OUTDOOR_BANNERS = [
  {
    id: 'solucoes-whatsapp',
    kicker: 'PAGEMASTER · SOLUÇÕES DIGITAIS',
    title: 'Soluções digitais para vender mais no WhatsApp',
    subtitle: 'Landing Pages · Catálogos · Sites · Sistemas Web',
    badgeIcon: 'calendar-linear',
    badgeText: 'Pronto em 5 a 10 dias',
    floatTag: 'Clientes prontos no celular',
    image: '/assets/images/banner-1-solucoes.jpg',
    imageAlt: 'Empresária segurando celular com atendimento PageMaster',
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

const STORE_VITRINE_META = {
  lp: {
    image: '/assets/images/banner-2-previa.jpg',
    imageAlt: 'Landing Page profissional exibida no notebook',
    badge: 'MAIS VENDIDO',
    timing: '5 a 7 dias úteis',
    category: 'TRÁFEGO PAGO · ANÚNCIOS',
    priceMain: 'R$ 490',
    priceAlt: 'HTML puro R$ 490 · Next.js R$ 790',
    installment: 'Pagamento único · 50/50 após a prévia',
    specs: [
      'Abertura rápida no 4G para Google e Meta Ads',
      'Pixel Meta, GTM e cliques no WhatsApp medidos',
      'Sem mensalidade · hospedagem na sua conta',
    ],
  },
  filtro: {
    image: '/assets/images/banner-4-filtro.jpg',
    imageAlt: 'Empresário usando o PageMaster Filtro WhatsApp no celular',
    badge: 'NOVIDADE · DESTAQUE',
    timing: 'Até 7 dias úteis',
    category: 'LANDING PAGE + FILTRO WHATSAPP',
    priceMain: 'R$ 690',
    priceAlt: 'Base R$ 690 · Pro c/ Painel Admin R$ 990',
    installment: 'Pagamento único · 50/50 após a prévia',
    specs: [
      'Landing page completa + filtro no botão de contato',
      'Cliente escolhe serviço, vê valor e informa prazo',
      'Versão Pro inclui Painel Admin + Placar ao vivo',
    ],
  },
  loja: {
    image: '/assets/images/banner-3-loja.jpg',
    imageAlt: 'Lojista gerenciando Loja Online no tablet',
    badge: 'ZERO COMISSÃO',
    timing: 'Painel Admin incluso',
    category: 'LOJA ONLINE · CATÁLOGO',
    priceMain: 'R$ 950',
    priceAlt: 'Pedidos no WhatsApp R$ 950 · PIX/Cartão R$ 1.300',
    installment: 'Pagamento único · 0% de taxa por venda',
    specs: [
      'Painel admin para cadastrar, editar e pausar itens',
      'Venda no WhatsApp ou com checkout PIX e cartão',
      '1º ano de domínio .com.br no seu nome',
    ],
  },
  institucional: {
    image: '/assets/images/hero-site-sistema.jpg',
    imageAlt: 'Site institucional e sistema web em ambiente corporativo',
    badge: 'SOB MEDIDA',
    timing: 'Até 10 dias úteis',
    category: 'EMPRESAS · SISTEMAS WEB',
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

const TRUST_HIGHLIGHTS = [
  {
    icon: 'clock-circle-linear',
    title: 'Entrega em 5 a 10 dias',
    desc: 'Com qualidade e agilidade',
  },
  {
    icon: 'wallet-money-linear',
    title: 'Pagamento 50/50',
    desc: '50% após a prévia e 50% na entrega',
  },
  {
    icon: 'layers-linear',
    title: 'Domínio e hospedagem seus',
    desc: 'Domínio .com.br, Netlify ou Cloudflare no seu nome',
  },
];

export default function EntryGate() {
  const pageRef = useRef(null);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { prefersReducedMotion, scrollTo } = useSmoothScroll();

  const activeBanner = OUTDOOR_BANNERS[bannerIndex];

  // Sticky header elevation on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled((window.scrollY || 0) > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-advance top outdoor billboard
  useEffect(() => {
    if (prefersReducedMotion || bannerPaused) return undefined;

    const timer = window.setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % OUTDOOR_BANNERS.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, bannerPaused]);

  // Entrance choreography
  useEffect(() => {
    if (prefersReducedMotion || !pageRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      const reveals = pageRef.current.querySelectorAll('[data-home-reveal]');
      const rows = pageRef.current.querySelectorAll('[data-home-row]');

      if (reveals.length) {
        tl.from(reveals, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          clearProps: 'transform,opacity',
        });
      }

      if (rows.length) {
        tl.from(
          rows,
          {
            y: 14,
            opacity: 0,
            duration: 0.45,
            stagger: 0.055,
            clearProps: 'transform,opacity',
          },
          '-=0.3'
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handlePrevBanner = () => {
    setBannerIndex(
      (prev) => (prev - 1 + OUTDOOR_BANNERS.length) % OUTDOOR_BANNERS.length
    );
  };

  const handleNextBanner = () => {
    setBannerIndex((prev) => (prev + 1) % OUTDOOR_BANNERS.length);
  };

  return (
    <div ref={pageRef} className="pm-home-vitrine">
      {/* Sticky Top Bar — follows user down with WhatsApp always accessible */}
      <header className={`pm-vitrine-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="pm-container pm-vitrine-header-inner">
          <Link
            href="/site"
            className="pm-vitrine-brand"
            aria-label="PageMaster — Ver site completo"
          >
            <Image
              src={BRAND_LOGOS.markCobalt}
              alt=""
              width={38}
              height={38}
              priority
              className="pm-vitrine-brand-mark"
            />
            <span className="pm-vitrine-brand-text">
              <strong>PageMaster</strong>
              <small>Soluções Web e Digitais</small>
            </span>
          </Link>

          <nav className="pm-vitrine-nav" aria-label="Atalhos da vitrine">
            <a
              href="#solucoes"
              className="pm-vitrine-nav-link"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#solucoes');
              }}
            >
              Produtos
            </a>
            <Link href="/portfolio" className="pm-vitrine-nav-link">
              Portfólio ({projects.length})
            </Link>
            <a href={SIMULATOR_URL} className="pm-vitrine-nav-link">
              Simular Orçamento
            </a>
            <Link href="/site" className="pm-vitrine-nav-link">
              Site Completo
            </Link>
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pm-vitrine-wa-btn"
          >
            <SolarIcon name="chat-round-dots-linear" size={18} />
            <span>WhatsApp Direto</span>
          </a>
        </div>
      </header>

      {/* Full-Bleed Hero Motion Carousel Banner */}
      <section className="pm-outdoor-wrap" aria-label="Destaques e avisos">
        <div
          className={`pm-outdoor${bannerPaused ? ' is-paused' : ''}`}
          data-home-reveal=""
          onMouseEnter={() => setBannerPaused(true)}
          onMouseLeave={() => setBannerPaused(false)}
          onFocusCapture={() => setBannerPaused(true)}
          onBlurCapture={() => setBannerPaused(false)}
        >
          {/* Animated editorial background photo (Ken Burns motion) */}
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
                <span className="pm-outdoor-kicker">{activeBanner.kicker}</span>
                <strong className="pm-outdoor-title">{activeBanner.title}</strong>
                <span className="pm-outdoor-sub">{activeBanner.subtitle}</span>

                <div className="pm-outdoor-cta-row">
                  {activeBanner.isAnchor ? (
                    <a
                      href={activeBanner.href}
                      className="pm-outdoor-pill"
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
                    <Link href={activeBanner.href} className="pm-outdoor-pill">
                      <SolarIcon name={activeBanner.badgeIcon} size={18} />
                      <span>{activeBanner.badgeText}</span>
                      <SolarIcon name="arrow-right-linear" size={16} />
                    </Link>
                  )}

                  <a
                    href="#solucoes"
                    className="pm-outdoor-ghost"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#solucoes');
                    }}
                  >
                    <span>Ver vitrine de produtos</span>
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

      {/* Main Solution Selector Section */}
      <section
        id="solucoes"
        className="pm-solutions-section"
        aria-labelledby="heading-solutions"
      >
        <div className="pm-container pm-solutions-shell">
          <div className="pm-solutions-head" data-home-reveal="">
            <h1 id="heading-solutions" className="pm-solutions-title">
              Escolha a solução ideal para o{' '}
              <span className="pm-solutions-accent">
                seu negócio
                <svg
                  className="pm-solutions-underline"
                  viewBox="0 0 220 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C58 3.2 158 2.2 217 8.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="pm-solutions-sub">
              Selecione o serviço que mais se encaixa no seu objetivo e você será
              direcionado para a página com todas as informações, valores e
              detalhes.
            </p>
          </div>

          {/* Storefront Shelf Header */}
          <div className="pm-store-shelf-bar" data-home-reveal="">
            <span>
              <strong>4 soluções prontas</strong> para contratar online
            </span>
            <span>Pagamento único · Sem mensalidade · Entrega em 5 a 10 dias</span>
          </div>

          {/* Storefront Product Vitrine Grid (2x2 Spacious E-commerce Cards) */}
          <div
            className="pm-store-grid"
            data-home-reveal=""
            role="list"
            aria-label="Vitrine de soluções PageMaster"
          >
            {productFocusOptions.map((item) => {
              const meta = STORE_VITRINE_META[item.id] || STORE_VITRINE_META.lp;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  role="listitem"
                  data-home-row=""
                  className={`pm-product-card${item.id === 'filtro' ? ' is-featured' : ''}`}
                >
                  <div className="pm-product-card-media">
                    <Image
                      src={meta.image}
                      alt={meta.imageAlt}
                      fill
                      sizes="(max-width: 820px) 100vw, 560px"
                      className="pm-product-card-img"
                    />
                    <div className="pm-product-card-media-scrim" aria-hidden="true" />
                    <span className="pm-product-card-badge">{meta.badge}</span>
                    <span className="pm-product-card-timing">
                      <SolarIcon name="clock-circle-linear" size={13} />
                      <span>{meta.timing}</span>
                    </span>
                  </div>

                  <div className="pm-product-card-body">
                    <span className="pm-product-card-cat">{meta.category}</span>
                    <h2 className="pm-product-card-title">{item.shortLabel}</h2>
                    <p className="pm-product-card-desc">{item.shortDesc}</p>

                    <ul className="pm-product-card-specs">
                      {meta.specs.map((spec) => (
                        <li key={spec}>
                          <SolarIcon name="check-circle-linear" size={16} />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pm-product-card-footer">
                    <div className="pm-product-card-price-block">
                      <span className="pm-product-card-price-label">A partir de</span>
                      <div className="pm-product-card-price-line">
                        <strong className="pm-product-card-price tabular">
                          {meta.priceMain}
                        </strong>
                        <span className="pm-product-card-price-pill">
                          {meta.priceAlt}
                        </span>
                      </div>
                      <span className="pm-product-card-price-sub">
                        {meta.installment}
                      </span>
                    </div>

                    <span className="pm-product-card-btn">
                      <span>Ver detalhes</span>
                      <SolarIcon name="arrow-right-linear" size={17} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* 3-Column Trust Highlights Row */}
          <div className="pm-trust-row" data-home-reveal="">
            {TRUST_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="pm-trust-item">
                <span className="pm-trust-icon" aria-hidden="true">
                  <SolarIcon name={item.icon} size={22} />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local & National SEO Editorial Strip */}
      <section className="pm-vitrine-seo" aria-label="Sobre a PageMaster">
        <div className="pm-container pm-vitrine-seo-inner">
          <h2>
            Criação e desenvolvimento de sites em Uberlândia (MG) e todo o Brasil
          </h2>
          <p>
            A <strong>PageMaster</strong> desenvolve sites profissionais,
            landing pages para Google Ads e Meta Ads, lojas online com painel
            administrativo e sistemas web sob medida em HTML e Next.js. Atendemos
            empresas, clínicas, arquitetos, restaurantes e negócios locais em{' '}
            <strong>Uberlândia, Triângulo Mineiro e em todo o Brasil</strong> —
            com entrega em 5 a 10 dias úteis, pagamento 50/50 após a prévia e
            sem mensalidade obrigatória.
          </p>
        </div>
      </section>

      {/* Clean Bottom Storefront Bar */}
      <footer className="pm-vitrine-footer">
        <div className="pm-container pm-vitrine-footer-inner">
          <p>
            <strong>PageMaster</strong> · Uberlândia (MG) e todo o Brasil ·
            Domínio .com.br e hospedagem no seu nome.
          </p>
          <div className="pm-vitrine-footer-links">
            <Link href="/portfolio">Portfólio ({projects.length} projetos)</Link>
            <a href={SIMULATOR_URL}>Simulador de orçamento</a>
            <Link href="/site">Ver site completo</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
