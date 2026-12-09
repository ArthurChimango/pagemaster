'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import SiteHeader from '../components/SiteHeader';
import SplitHeading from '../components/SplitHeading';
import SolarIcon from '../components/SolarIcon';
import ContactSection from '../components/ContactSection';
import SiteFooter from '../components/SiteFooter';
import WhatsAppFloat from '../components/WhatsAppFloat';
import { portfolioCategories, projects } from '../lib/siteData';

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return projects.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        !normalizedQuery ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        item.segment.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <>
      <SiteHeader mode="portfolio" />
      <main id="conteudo-principal">
        <section
          id="top"
          className="pm-archive-hero surface-obsidian"
          aria-labelledby="heading-portfolio-archive"
        >
          <div className="pm-container">
            <div className="pm-section-header" style={{ marginBottom: 0 }}>
              <div id="heading-portfolio-archive">
                <SplitHeading
                  as="h1"
                  mode="scroll"
                  className="pm-hero-title"
                  segments={[
                    { text: 'Projetos reais ' },
                    { text: 'publicados ', className: 'pm-hero-title-accent' },
                    { text: 'para clientes.' },
                  ]}
                />
              </div>
              <p className="pm-section-summary">
                Navegue por segmento ou pesquise pelo tipo de projeto. Todos os
                cards abrem diretamente o site em produção para você testar a
                velocidade no celular ou computador.
              </p>
            </div>
          </div>
        </section>

        <section
          id="galeria"
          className="pm-section pm-section-obsidian surface-obsidian"
          style={{ paddingTop: '1rem' }}
          aria-label="Galeria filtrável de projetos"
        >
          <div className="pm-container">
            <div className="pm-filter-bar">
              <div
                className="pm-filter-group"
                role="group"
                aria-label="Filtrar projetos por categoria"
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

              <div className="pm-search-box">
                <label htmlFor="portfolio-search" className="sr-only">
                  Buscar cliente, segmento ou projeto
                </label>
                <span className="pm-search-icon" aria-hidden="true">
                  <SolarIcon name="magnifier-linear" size={18} />
                </span>
                <input
                  id="portfolio-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Buscar cliente ou segmento..."
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="pm-search-clear"
                    aria-label="Limpar busca"
                    onClick={() => setSearchQuery('')}
                  >
                    <SolarIcon name="close-circle-linear" size={18} />
                  </button>
                )}
              </div>
            </div>

            <p className="sr-only" aria-live="polite">
              {filteredItems.length === 1
                ? '1 projeto encontrado.'
                : `${filteredItems.length} projetos encontrados.`}
            </p>

            {filteredItems.length === 0 ? (
              <div className="pm-empty-state">
                <h3>Nenhum projeto encontrado com esse filtro</h3>
                <p>
                  Tente limpar a busca ou voltar para a visualização completa de
                  todos os 7 clientes publicados.
                </p>
                <button
                  type="button"
                  className="pm-btn pm-btn-cobalt"
                  onClick={handleResetFilters}
                >
                  <span>Mostrar todos os projetos</span>
                </button>
              </div>
            ) : (
              <div className="pm-portfolio-grid">
                {filteredItems.map((project, index) => (
                  <a
                    key={project.id}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`pm-project-item${
                      index < 2 && selectedCategory === 'all' && !searchQuery
                        ? ' is-featured'
                        : ''
                    }`}
                    aria-label={`Abrir site publicado: ${project.title} (${project.categoryLabel})`}
                  >
                    <div className="pm-project-media">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        priority={index < 2}
                        sizes={
                          index < 2 && selectedCategory === 'all' && !searchQuery
                            ? '(max-width: 640px) 100vw, 50vw'
                            : '(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw'
                        }
                        className="pm-project-img-inner"
                        style={{ objectPosition: project.focalPosition }}
                      />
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
                        <span className="pm-project-domain">
                          {project.domain}
                        </span>
                        <span className="pm-project-arrow">
                          <span>Abrir projeto</span>
                          <SolarIcon name="arrow-right-up-linear" size={16} />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        <ContactSection selectedPackage="" selectionStamp={0} />
      </main>
      <SiteFooter mode="portfolio" />
      <WhatsAppFloat />
    </>
  );
}
