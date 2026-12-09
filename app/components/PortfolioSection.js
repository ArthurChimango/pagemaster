'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import { SIMULATOR_URL, WHATSAPP_URL, projects } from '../lib/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection() {
  const sectionRef = useRef(null);
  const { prefersReducedMotion, scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const cards = sectionRef.current.querySelectorAll('[data-project-card]');

      cards.forEach((card, idx) => {
        gsap.from(card, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          delay: (idx % 3) * 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });

        const img = card.querySelector('[data-parallax-img]');
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="pm-section pm-section-obsidian surface-obsidian"
      aria-labelledby="heading-portfolio"
    >
      <div className="pm-container">
        <div className="pm-section-header">
          <div id="heading-portfolio">
            <SplitHeading
              as="h2"
              className="pm-section-title"
              text="Abra cada site no celular e teste a velocidade."
            />
          </div>
          <div>
            <p className="pm-section-summary">
              7 projetos reais no ar para clínicas, terapeutas, arquitetos,
              buffet, varejo e empresas — cada link abre o endereço publicado do
              cliente.
            </p>
            <div style={{ marginTop: '1.25rem' }}>
              <Link href="/portfolio" className="pm-btn pm-btn-outline-dark">
                <SolarIcon name="monitor-smartphone-linear" size={18} />
                <span>Explorar arquivo com filtros</span>
                <SolarIcon name="arrow-right-linear" size={17} />
              </Link>
            </div>
          </div>
        </div>

        <div className="pm-portfolio-grid">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              data-project-card=""
              className={`pm-project-item${project.featured ? ' is-featured' : ''}`}
              aria-label={`Abrir site publicado: ${project.title} (${project.categoryLabel})`}
            >
              <div className="pm-project-media">
                <div
                  data-parallax-img=""
                  className="pm-project-img-wrap"
                >
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes={
                      project.featured
                        ? '(max-width: 640px) 100vw, 50vw'
                        : '(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw'
                    }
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
                    <span>Abrir projeto</span>
                    <SolarIcon name="arrow-right-up-linear" size={16} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div
          className="pm-cta-band"
          style={{
            background: '#11192a',
            border: '1px solid rgba(244, 245, 240, 0.14)',
          }}
        >
          <div className="pm-cta-band-copy">
            <h3>Gostou do padrão de entrega?</h3>
            <p>
              Simule o valor do seu projeto agora ou mande uma mensagem para
              reservar sua vaga deste mês.
            </p>
          </div>
          <div className="pm-cta-band-actions">
            <a href={SIMULATOR_URL} className="pm-btn pm-btn-cobalt">
              <SolarIcon name="calculator-minimalistic-linear" size={18} />
              <span>Simular orçamento</span>
            </a>
            <a
              href="#pacotes"
              className="pm-btn pm-btn-outline-dark"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#pacotes');
              }}
            >
              <span>Comparar pacotes</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-btn pm-btn-wa-dark"
            >
              <SolarIcon name="chat-round-dots-linear" size={18} />
              <span>WhatsApp</span>
              <SolarIcon name="arrow-right-up-linear" size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
