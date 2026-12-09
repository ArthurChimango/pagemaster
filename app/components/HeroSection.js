'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import HeroShaderCanvas from './HeroShaderCanvas';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  SIMULATOR_URL,
  WHATSAPP_URL,
  heroSpecs,
  projects,
} from '../lib/siteData';

const STAGE_ITEMS = [
  {
    id: 'studio-architecture',
    tabLabel: 'Arquitetura',
    title: 'Engenharia limpa para abrir rápido no 4G',
    subtitle: 'HTML ou Next.js · Netlify / Cloudflare',
    image: '/assets/hero-stage.jpg',
    alt: 'Composição arquitetônica de painéis de vidro escuro com luz azul representando a engenharia web da PageMaster',
    href: '#pacotes',
    cta: 'Ver pacotes',
    external: false,
  },
  {
    id: projects[0].id,
    tabLabel: 'Ferreira Filippo',
    title: projects[0].title,
    subtitle: projects[0].domain,
    image: projects[0].image,
    alt: projects[0].alt,
    href: projects[0].href,
    cta: 'Abrir ao vivo',
    external: true,
  },
  {
    id: projects[1].id,
    tabLabel: 'IsaBlack',
    title: projects[1].title,
    subtitle: projects[1].domain,
    image: projects[1].image,
    alt: projects[1].alt,
    href: projects[1].href,
    cta: 'Abrir ao vivo',
    external: true,
  },
  {
    id: projects[3].id,
    tabLabel: 'Carlos Alberto',
    title: projects[3].title,
    subtitle: projects[3].domain,
    image: projects[3].image,
    alt: projects[3].alt,
    href: projects[3].href,
    cta: 'Abrir ao vivo',
    external: true,
  },
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { prefersReducedMotion, scrollTo } = useSmoothScroll();

  const activeStage = STAGE_ITEMS[activeIndex];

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
          duration: 0.85,
          stagger: 0.04,
          clearProps: 'transform,opacity',
        });
      }

      if (copyEls.length) {
        tl.from(
          copyEls,
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.52'
        );
      }

      if (stageRef.current) {
        tl.from(
          stageRef.current,
          {
            y: 28,
            scale: 0.975,
            opacity: 0,
            duration: 0.85,
            clearProps: 'transform,opacity',
          },
          '-=0.68'
        );
      }

      if (specEls.length) {
        tl.from(
          specEls,
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Subtle additive pointer tilt on fine pointers (never required for usability)
  useEffect(() => {
    if (prefersReducedMotion || !stageRef.current) return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return undefined;

    const el = stageRef.current;
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const applyTransform = () => {
      rafId = 0;
      el.style.transform = `perspective(1100px) rotateX(${targetY.toFixed(2)}deg) rotateY(${targetX.toFixed(2)}deg)`;
    };

    const handleMove = (event) => {
      if (event.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      targetX = px * 4.5;
      targetY = -py * 4.5;
      if (!rafId) rafId = window.requestAnimationFrame(applyTransform);
    };

    const reset = () => {
      targetX = 0;
      targetY = 0;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      el.style.transform = '';
    };

    el.addEventListener('pointermove', handleMove, { passive: true });
    el.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);

    return () => {
      reset();
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="pm-hero surface-obsidian"
      aria-label="Apresentação PageMaster"
    >
      <HeroShaderCanvas containerRef={heroRef} />

      <div className="pm-container pm-hero-grid">
        <div>
          <SplitHeading
            as="h1"
            mode="hero"
            className="pm-hero-title"
            segments={[
              { text: 'Páginas rápidas que ' },
              { text: 'geram contatos ', className: 'pm-hero-title-accent' },
              { text: 'no WhatsApp.' },
            ]}
          />

          <p className="pm-hero-lead" data-hero-reveal="">
            Crio landing pages, sites institucionais e lojas online em HTML ou
            Next.js, hospedados no Netlify ou Cloudflare no seu nome. Pagamento
            50/50 após aprovar a prévia ou integral, com contrato e Nota Fiscal
            opcionais.
          </p>

          <div className="pm-hero-actions" data-hero-reveal="">
            <a href={SIMULATOR_URL} className="pm-btn pm-btn-cobalt">
              <SolarIcon name="calculator-minimalistic-linear" size={18} />
              <span>Simular orçamento na hora</span>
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
              Domínio .com.br e hospedagem no seu CPF/CNPJ · Atendimento direto em
              Uberlândia (MG) e todo o Brasil
            </span>
          </p>
        </div>

        <div ref={stageRef} className="pm-hero-stage-shell">
          <div className="pm-hero-stage-media">
            <Image
              key={activeStage.id}
              src={activeStage.image}
              alt={activeStage.alt}
              fill
              priority
              sizes="(max-width: 1080px) 100vw, 46vw"
              className="pm-hero-stage-artwork"
            />
            <div className="pm-hero-stage-vignette" aria-hidden="true" />
          </div>

          <div className="pm-hero-specimen-bar">
            <div className="pm-hero-specimen-head">
              <div className="pm-hero-specimen-meta">
                <span className="pm-hero-specimen-title">
                  {activeStage.title}
                </span>
                <span className="pm-hero-specimen-domain">
                  {activeStage.subtitle}
                </span>
              </div>

              {activeStage.external ? (
                <a
                  href={activeStage.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-hero-specimen-open"
                >
                  <span>{activeStage.cta}</span>
                  <SolarIcon name="arrow-right-up-linear" size={15} />
                </a>
              ) : (
                <a
                  href={activeStage.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(activeStage.href);
                  }}
                  className="pm-hero-specimen-open"
                >
                  <span>{activeStage.cta}</span>
                  <SolarIcon name="arrow-right-linear" size={15} />
                </a>
              )}
            </div>

            <div
              className="pm-hero-tabs"
              role="tablist"
              aria-label="Alternar prévia em destaque"
            >
              {STAGE_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  className="pm-hero-tab"
                  onClick={() => setActiveIndex(idx)}
                >
                  {item.tabLabel}
                </button>
              ))}
            </div>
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
