'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';

const REEL_SCENES = [
  {
    id: 'lp-ads',
    label: 'Landing Page',
    tag: 'Anúncio → WhatsApp',
    title: 'Páginas leves que transformam cliques em conversas',
    description:
      'Abertura rápida no 4G, design sob medida e botão de WhatsApp pronto para quem anuncia no Google e Meta Ads.',
    href: '/landing-page',
    cta: 'Ver Landing Pages',
    price: 'R$ 490 ou R$ 790',
  },
  {
    id: 'loja-online',
    label: 'Loja Online',
    tag: 'Catálogo + Painel Admin',
    title: 'Sua loja no ar com painel próprio e 0% de comissão',
    description:
      'Cadastre e edite produtos sozinho. Receba pedidos prontos no WhatsApp ou venda com PIX e cartão direto no site.',
    href: '/loja-online',
    cta: 'Ver Loja Online',
    price: 'R$ 950 ou R$ 1.300',
  },
  {
    id: 'filtro-wa',
    label: 'Filtro WhatsApp',
    tag: 'LP Completa + Triagem',
    title: 'Landing page completa com filtro inteligente no botão de contato',
    description:
      'O cliente conhece todo o seu serviço na página e, ao clicar em contato, responde serviço, valor e prazo antes de abrir o WhatsApp.',
    href: '/filtro-whatsapp',
    cta: 'Ver Filtro WhatsApp',
    price: 'R$ 690 ou R$ 990',
  },
];

const SCENE_DURATION_MS = 5600;

export default function HomeMotionShowcase() {
  const stageRef = useRef(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { prefersReducedMotion } = useSmoothScroll();

  const activeScene = REEL_SCENES[sceneIndex];

  // Auto-advance scenes like a continuous motion commercial
  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % REEL_SCENES.length);
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  // GSAP scene choreography on every scene change
  useEffect(() => {
    if (prefersReducedMotion || !stageRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      const copyEls = stageRef.current.querySelectorAll('[data-reel-copy]');
      const visualEls = stageRef.current.querySelectorAll('[data-reel-visual]');
      const floatEls = stageRef.current.querySelectorAll('[data-reel-float]');
      const stepEls = stageRef.current.querySelectorAll('[data-reel-step]');

      if (copyEls.length) {
        tl.fromTo(
          copyEls,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, clearProps: 'transform,opacity' }
        );
      }

      if (visualEls.length) {
        tl.fromTo(
          visualEls,
          { y: 26, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.7, stagger: 0.09, clearProps: 'transform,opacity' },
          '-=0.4'
        );
      }

      if (stepEls.length) {
        tl.fromTo(
          stepEls,
          { x: -14, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.45, stagger: 0.24, clearProps: 'transform,opacity' },
          '-=0.35'
        );
      }

      if (floatEls.length) {
        tl.fromTo(
          floatEls,
          { y: 16, scale: 0.92, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.55, stagger: 0.14, clearProps: 'transform,opacity' },
          '-=0.25'
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [sceneIndex, prefersReducedMotion]);

  return (
    <section
      id="vitrine-motion"
      className="pm-reel-section"
      aria-labelledby="heading-motion-reel"
    >
      <div className="pm-container">
        <div
          ref={stageRef}
          className="pm-reel-shell surface-obsidian"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Top video-like progress bars + controls */}
          <div className="pm-reel-topbar">
            <div className="pm-reel-progress-row" role="tablist" aria-label="Cenas da vitrine animada">
              {REEL_SCENES.map((scene, idx) => {
                const isActive = idx === sceneIndex;
                const isDone = idx < sceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`pm-reel-progress-btn${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                    onClick={() => setSceneIndex(idx)}
                  >
                    <span className="pm-reel-progress-label">{scene.label}</span>
                    <span className="pm-reel-progress-track" aria-hidden="true">
                      <span
                        className={`pm-reel-progress-fill${isActive && !isPaused && !prefersReducedMotion ? ' is-running' : ''}`}
                        style={{ animationDuration: `${SCENE_DURATION_MS}ms` }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="pm-reel-play-btn"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Retomar animação' : 'Pausar animação'}
            >
              {isPaused ? (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              ) : (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              )}
              <span>{isPaused ? 'Reproduzir' : 'Pausar'}</span>
            </button>
          </div>

          {/* Main 2-column motion stage */}
          <div className="pm-reel-grid" key={activeScene.id}>
            <div className="pm-reel-copy">
              <span className="pm-reel-tag" data-reel-copy="">
                <span className="pm-reel-live-dot" aria-hidden="true" />
                <span>{activeScene.tag}</span>
              </span>

              <h2 id="heading-motion-reel" className="pm-reel-title" data-reel-copy="">
                {activeScene.title}
              </h2>

              <p className="pm-reel-desc" data-reel-copy="">
                {activeScene.description}
              </p>

              <div className="pm-reel-meta" data-reel-copy="">
                <span className="pm-reel-price-label">Investimento único</span>
                <strong className="pm-reel-price-value tabular">{activeScene.price}</strong>
              </div>

              <div className="pm-reel-actions" data-reel-copy="">
                <Link href={activeScene.href} className="pm-btn pm-btn-cobalt">
                  <span>{activeScene.cta}</span>
                  <SolarIcon name="arrow-right-linear" size={17} />
                </Link>
                <Link href="/portfolio" className="pm-btn pm-btn-outline-dark">
                  <span>Ver 9 sites reais</span>
                  <SolarIcon name="arrow-right-up-linear" size={16} />
                </Link>
              </div>
            </div>

            {/* Right visual canvas tailored per scene */}
            <div className="pm-reel-stage" aria-hidden="true">
              {activeScene.id === 'lp-ads' && (
                <div className="pm-scene-lp">
                  <div className="pm-scene-phone pm-scene-phone-main" data-reel-visual="">
                    <div className="pm-scene-phone-bar">
                      <span className="pm-scene-dot" />
                      <span>institutoferreirafilippo.com.br</span>
                    </div>
                    <div className="pm-scene-phone-media">
                      <Image
                        src="/assets/mobile-previews/instituto-ferreira-filippo.webp"
                        alt=""
                        fill
                        sizes="240px"
                        style={{ objectFit: 'cover', objectPosition: 'center top' }}
                      />
                    </div>
                  </div>

                  <div className="pm-scene-phone pm-scene-phone-back" data-reel-visual="">
                    <div className="pm-scene-phone-bar">
                      <span className="pm-scene-dot" />
                      <span>cristeixeiracamuflagem.com.br</span>
                    </div>
                    <div className="pm-scene-phone-media">
                      <Image
                        src="/assets/mobile-previews/cris-teixeira-camuflagem.webp"
                        alt=""
                        fill
                        sizes="200px"
                        style={{ objectFit: 'cover', objectPosition: 'center top' }}
                      />
                    </div>
                  </div>

                  <div className="pm-scene-toast pm-scene-toast-wa" data-reel-float="">
                    <span className="pm-scene-toast-icon">
                      <SolarIcon name="chat-round-dots-linear" size={16} />
                    </span>
                    <div>
                      <strong>Novo contato via Landing Page</strong>
                      <span>“Olá! Vi sua página e quero agendar.”</span>
                    </div>
                  </div>

                  <div className="pm-scene-chip pm-scene-chip-speed" data-reel-float="">
                    <SolarIcon name="bolt-circle-linear" size={15} />
                    <span>Abertura rápida no 4G</span>
                  </div>
                </div>
              )}

              {activeScene.id === 'loja-online' && (
                <div className="pm-scene-store">
                  <div className="pm-scene-desktop" data-reel-visual="">
                    <div className="pm-scene-browser-head">
                      <span className="pm-scene-win-dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="pm-scene-browser-url">ninnomercado.com.br</span>
                    </div>
                    <div className="pm-scene-desktop-media">
                      <Image
                        src="/assets/images/ninno-mercado.webp"
                        alt=""
                        fill
                        sizes="460px"
                        style={{ objectFit: 'cover', objectPosition: 'center top' }}
                      />
                    </div>
                  </div>

                  <div className="pm-scene-phone pm-scene-phone-overlay" data-reel-visual="">
                    <div className="pm-scene-phone-bar">
                      <span className="pm-scene-dot" />
                      <span>ninnomercado.com.br</span>
                    </div>
                    <div className="pm-scene-phone-media">
                      <Image
                        src="/assets/mobile-previews/ninno-mercado.webp"
                        alt=""
                        fill
                        sizes="180px"
                        style={{ objectFit: 'cover', objectPosition: 'center top' }}
                      />
                    </div>
                  </div>

                  <div className="pm-scene-toast pm-scene-toast-store" data-reel-float="">
                    <span className="pm-scene-toast-icon pm-scene-toast-icon-blue">
                      <SolarIcon name="shop-2-linear" size={16} />
                    </span>
                    <div>
                      <strong>Pedido montado na loja · 0% comissão</strong>
                      <span>Painel admin próprio · WhatsApp ou PIX</span>
                    </div>
                  </div>
                </div>
              )}

              {activeScene.id === 'filtro-wa' && (
                <div className="pm-scene-filter">
                  <div className="pm-scene-filter-card" data-reel-visual="">
                    <div className="pm-scene-filter-head">
                      <span className="pm-scene-dot" />
                      <span>Triagem em 3 cliques antes do WhatsApp</span>
                    </div>

                    <div className="pm-scene-filter-steps">
                      <div className="pm-scene-filter-row is-checked" data-reel-step="">
                        <span className="pm-scene-step-num">1</span>
                        <div>
                          <small>Qual serviço você precisa?</small>
                          <strong>Landing Page para Anúncios</strong>
                        </div>
                        <SolarIcon name="check-circle-linear" size={18} />
                      </div>

                      <div className="pm-scene-filter-row is-checked" data-reel-step="">
                        <span className="pm-scene-step-num">2</span>
                        <div>
                          <small>Qual o momento do projeto?</small>
                          <strong>Quero colocar no ar este mês</strong>
                        </div>
                        <SolarIcon name="check-circle-linear" size={18} />
                      </div>

                      <div className="pm-scene-filter-row is-checked" data-reel-step="">
                        <span className="pm-scene-step-num">3</span>
                        <div>
                          <small>Já possui domínio ou anúncios?</small>
                          <strong>Sim, já rodo Google e Meta Ads</strong>
                        </div>
                        <SolarIcon name="check-circle-linear" size={18} />
                      </div>
                    </div>

                    <div className="pm-scene-filter-result" data-reel-float="">
                      <SolarIcon name="chat-round-dots-linear" size={17} />
                      <span>Ficha pronta enviada direto no seu WhatsApp</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
