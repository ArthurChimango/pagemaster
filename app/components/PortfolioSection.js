'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  SIMULATOR_URL,
  WHATSAPP_URL,
  buildWhatsAppUrl,
  getProductFocusById,
  portfolioCategories,
  projects,
} from '../lib/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection({
  activeFocus = 'all',
  onSelectFocus,
  onOpenWhatsApp,
}) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { prefersReducedMotion, scrollTo } = useSmoothScroll();

  const currentFocus = getProductFocusById(activeFocus);
  const whatsAppHref = currentFocus
    ? buildWhatsAppUrl(currentFocus.whatsappMessage)
    : WHATSAPP_URL;

  const filteredProjects = useMemo(() => {
    if (currentFocus) {
      return projects.filter((item) =>
        currentFocus.projectIds.includes(item.id)
      );
    }
    if (selectedCategory === 'all') return projects;
    return projects.filter((item) => item.category === selectedCategory);
  }, [currentFocus, selectedCategory]);

  useEffect(() => {
    if (prefersReducedMotion || !gridRef.current || currentFocus) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const cards = gridRef.current.querySelectorAll('[data-project-card]');
      if (!cards.length) return;

      gsap.from(cards, {
        y: 22,
        opacity: 0,
        duration: 0.62,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, currentFocus]);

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
              text="Abra cada projeto no celular e teste a velocidade."
            />
          </div>
          <p className="pm-section-summary">
            {currentFocus
              ? currentFocus.portfolioSummary
              : `${projects.length} projetos publicados para clínicas, estética, lojas online, terapeutas, arquitetos, buffet e empresas. Clique em qualquer item para abrir o site real do cliente.`}
          </p>
        </div>

        <div className="pm-portfolio-toolbar">
          {currentFocus ? (
            <div className="pm-filter-group">
              <span className="pm-filter-btn" aria-pressed="true">
                Exemplos de {currentFocus.shortLabel} ({filteredProjects.length})
              </span>
              {onSelectFocus && (
                <button
                  type="button"
                  className="pm-filter-btn"
                  onClick={() => onSelectFocus('all')}
                >
                  Ver todos os {projects.length} projetos
                </button>
              )}
            </div>
          ) : (
            <div
              className="pm-filter-group"
              role="group"
              aria-label="Filtrar projetos por segmento"
            >
              {portfolioCategories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  aria-pressed={selectedCategory === cat.key}
                  className="pm-filter-btn"
                  onClick={() => setSelectedCategory(cat.key)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}

          <Link href="/portfolio" className="pm-btn pm-btn-outline-dark">
            <SolarIcon name="monitor-smartphone-linear" size={18} />
            <span>Ver todos os projetos</span>
            <SolarIcon name="arrow-right-linear" size={17} />
          </Link>
        </div>

        <p className="sr-only" aria-live="polite">
          {filteredProjects.length === 1
            ? 'Exibindo 1 projeto.'
            : `Exibindo ${filteredProjects.length} projetos.`}
        </p>

        <div ref={gridRef} className="pm-portfolio-grid">
          {filteredProjects.map((project, idx) => {
            const isFeatured =
              (!currentFocus && selectedCategory === 'all' && idx < 2) ||
              (currentFocus && filteredProjects.length === 2);
            return (
              <a
                key={project.id}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                data-project-card=""
                className={`pm-project-item${isFeatured ? ' is-featured' : ''}`}
                aria-label={`Abrir site publicado: ${project.title} (${project.categoryLabel})`}
              >
                <div className="pm-project-media">
                  <div className="pm-project-img-wrap">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      loading="lazy"
                      sizes={
                        isFeatured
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
                      <span>Abrir site</span>
                      <SolarIcon name="arrow-right-up-linear" size={16} />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div
          className="pm-cta-band"
          style={{
            background: 'var(--surface-obsidian-card)',
            border: '1px solid var(--border-dark)',
          }}
        >
          <div className="pm-cta-band-copy">
            <h3>Quer algo assim para o seu negócio?</h3>
            <p>
              Simule o valor agora ou mande uma mensagem no WhatsApp para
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
            {onOpenWhatsApp ? (
              <button
                type="button"
                className="pm-btn pm-btn-wa-dark"
                onClick={onOpenWhatsApp}
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>WhatsApp</span>
                <SolarIcon name="arrow-right-up-linear" size={17} />
              </button>
            ) : (
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-btn pm-btn-wa-dark"
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>WhatsApp</span>
                <SolarIcon name="arrow-right-up-linear" size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
