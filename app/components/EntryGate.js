'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import MasterFrame from './MasterFrame';
import MasterBlocks from './MasterBlocks';
import SolarIcon from './SolarIcon';
import WhatsAppFloat from './WhatsAppFloat';
import WhatsAppPickerModal from './WhatsAppPickerModal';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  SIMULATOR_URL,
  guarantees,
  productFocusOptions,
  projects,
} from '../lib/siteData';

const FEATURED_CASES = [
  {
    number: '01',
    id: 'ninno-mercado',
    typeLabel: 'Catálogo Digital',
    problem: 'Pedidos dispersos no WhatsApp sem vitrine organizada por categoria.',
    solution:
      'Catálogo digital para transformar estoque em uma experiência organizada de consulta e venda.',
    mainFeature: 'Busca, filtros por faixa etária e sacola de pedidos',
  },
  {
    number: '02',
    id: 'instituto-ferreira-filippo',
    typeLabel: 'Landing Page & Agendamento',
    problem: 'Apresentar múltiplos serviços clínicos de forma clara no celular.',
    solution:
      'Landing page criada para apresentar a oferta e conduzir o visitante até o contato.',
    mainFeature: 'Estrutura por serviço e encaminhamento direto para avaliação',
  },
  {
    number: '03',
    id: 'cr-buffet',
    typeLabel: 'Sistema de Cardápio',
    problem: 'Cardápio estático em PDF difícil de consultar e atualizar.',
    solution:
      'Site institucional integrado a cardápio digital rápido para pedidos e orçamentos online.',
    mainFeature: 'Cardápio interativo no celular sem comissão por pedido',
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

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Entendemos',
    desc: 'Conhecemos o negócio, o problema e o objetivo.',
  },
  {
    number: '02',
    title: 'Estruturamos',
    desc: 'Planejamos a experiência, os fluxos e as funcionalidades.',
  },
  {
    number: '03',
    title: 'Construímos',
    desc: 'Transformamos a estrutura em uma solução digital.',
  },
  {
    number: '04',
    title: 'Entregamos',
    desc: 'Publicamos, validamos e deixamos tudo funcionando.',
  },
];

const FORMAT_CARDS = [
  {
    id: 'lp',
    tag: '01 · LANDING PAGE',
    title: 'Landing Page para Anúncios',
    price: 'R$ 490 ou R$ 790',
    desc: 'HTML puro (R$ 490) ou Next.js com briefing por áudio, Pixel Meta, GTM e 1º ano de domínio .com.br (R$ 790).',
    href: '/landing-page',
  },
  {
    id: 'filtro',
    tag: '02 · FILTRO WHATSAPP',
    title: 'Page Master Filtro WhatsApp',
    price: 'R$ 690 ou R$ 990',
    desc: 'Landing page completa com filtro no botão de contato (serviço, valor e prazo). Versão Pro inclui Painel Admin e Placar.',
    href: '/filtro-whatsapp',
    highlighted: true,
  },
  {
    id: 'loja',
    tag: '03 · LOJA ONLINE',
    title: 'Loja Catálogo / Online',
    price: 'R$ 950 ou R$ 1.300',
    desc: 'Painel admin para gerenciar produtos sozinho. Pedidos prontos no WhatsApp (R$ 950) ou PIX e cartão no site (R$ 1.300).',
    href: '/loja-online',
  },
  {
    id: 'institucional',
    tag: '04 · SITE & SISTEMA',
    title: 'Site Institucional ou Sistema Web',
    price: 'R$ 1.190',
    desc: 'Site institucional de até 5 páginas em Next.js com SEO local, ou sistema de agendamento 24h / cardápio digital.',
    href: '/site-sistema',
  },
];

export default function EntryGate() {
  const [waModalOpen, setWaModalOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const resolvedCases = FEATURED_CASES.map((item) => {
    const project = projects.find((p) => p.id === item.id);
    return { ...item, project };
  }).filter((item) => Boolean(item.project));

  return (
    <div id="top" className="pm-ds-page">
      <SiteHeader mode="home" onOpenWhatsApp={() => setWaModalOpen(true)} />

      <main id="conteudo-principal">
        {/* HERO — Limpo, Branco Frio (#F8FAFD), Master Frame + Master Blocks */}
        <section className="pm-ds-hero" aria-labelledby="heading-hero">
          <div className="pm-container pm-ds-hero-grid">
            <div className="pm-ds-hero-copy">
              <span className="pm-ds-label">
                ARQUITETURA DIGITAL PARA NEGÓCIOS
              </span>

              <h1 id="heading-hero" className="pm-ds-hero-title">
                Projetamos o digital para trabalhar pelo{' '}
                <span className="pm-ds-accent">seu negócio.</span>
              </h1>

              <p className="pm-ds-hero-lead">
                Sites, landing pages e sistemas sob medida para vender,
                organizar, atender e escalar.
              </p>

              <div className="pm-ds-hero-actions">
                <button
                  type="button"
                  className="pm-ds-btn pm-ds-btn-primary"
                  onClick={() => setWaModalOpen(true)}
                >
                  <span>Solicitar proposta</span>
                  <SolarIcon name="arrow-right-linear" size={17} />
                </button>

                <a
                  href="#projetos"
                  className="pm-ds-btn pm-ds-btn-secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#projetos');
                  }}
                >
                  <span>Ver projetos</span>
                </a>

                <a
                  href={SIMULATOR_URL}
                  className="pm-ds-btn pm-ds-btn-ghost"
                >
                  <SolarIcon name="calculator-minimalistic-linear" size={17} />
                  <span>Simular orçamento</span>
                </a>
              </div>

              <div className="pm-ds-hero-facts" aria-label="Condições principais">
                <span>A partir de R$ 490</span>
                <span>Pronto em 5 a 10 dias úteis</span>
                <span>Pagamento único · Sem mensalidade</span>
              </div>
            </div>

            <div className="pm-ds-hero-visual">
              <MasterBlocks />
            </div>
          </div>
        </section>

        {/* PROJETOS REAIS — Cards grandes, numerados 01, 02, 03 */}
        <section
          id="projetos"
          className="pm-ds-section pm-ds-surface-pure"
          aria-labelledby="heading-projetos"
        >
          <div className="pm-container">
            <div className="pm-ds-section-head">
              <div>
                <span className="pm-ds-label">PROJETOS REAIS</span>
                <h2 id="heading-projetos" className="pm-ds-h2">
                  Cases que geram resultado.
                </h2>
              </div>

              <Link href="/portfolio" className="pm-ds-inline-link">
                <span>Ver todos os projetos ({projects.length})</span>
                <SolarIcon name="arrow-right-linear" size={17} />
              </Link>
            </div>

            <div className="pm-ds-cases-grid">
              {resolvedCases.map(({ number, typeLabel, problem, solution, mainFeature, project }) => (
                <article key={project.id} className="pm-ds-case-card">
                  <div className="pm-ds-case-media">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 900px) 100vw, 380px"
                      className="pm-ds-case-img"
                      style={{ objectPosition: project.focalPosition }}
                    />
                  </div>

                  <div className="pm-ds-case-body">
                    <div className="pm-ds-case-meta">
                      <span className="pm-ds-case-num">{number}</span>
                      <span className="pm-ds-case-seg">
                        {typeLabel} · {project.segment}
                      </span>
                    </div>

                    <h3 className="pm-ds-case-title">{project.title}</h3>

                    <dl className="pm-ds-case-details">
                      <div>
                        <dt>Problema</dt>
                        <dd>{problem}</dd>
                      </div>
                      <div>
                        <dt>Solução</dt>
                        <dd>{solution}</dd>
                      </div>
                      <div>
                        <dt>Principal função</dt>
                        <dd>{mainFeature}</dd>
                      </div>
                    </dl>

                    <div className="pm-ds-case-footer">
                      <span className="pm-ds-case-domain">{project.domain}</span>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pm-ds-case-link"
                        aria-label={`Abrir projeto real: ${project.title}`}
                      >
                        <span>Abrir projeto</span>
                        <SolarIcon name="arrow-right-up-linear" size={16} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SOLUÇÕES POR NECESSIDADE + FORMATOS COM PREÇO ABERTO */}
        <section
          id="solucoes"
          className="pm-ds-section pm-ds-surface-white"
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

            {/* 5 Pilares por necessidade (Prancha Página 2 & 11) */}
            <div className="pm-ds-pillars-grid">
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

            {/* 4 Formatos com preços transparentes (preservando páginas dedicadas) */}
            <div className="pm-ds-formats-header">
              <h3 className="pm-ds-h3">Escolha o formato ideal e veja os valores</h3>
              <a href={SIMULATOR_URL} className="pm-ds-inline-link">
                <span>Abrir simulador de orçamento</span>
                <SolarIcon name="arrow-right-linear" size={16} />
              </a>
            </div>

            <div className="pm-ds-formats-grid">
              {FORMAT_CARDS.map((card) => (
                <Link
                  key={card.id}
                  href={card.href}
                  className={`pm-ds-format-card${
                    card.highlighted ? ' is-highlighted' : ''
                  }`}
                >
                  <div className="pm-ds-format-top">
                    <span className="pm-ds-format-tag">{card.tag}</span>
                    <strong className="pm-ds-format-price tabular">
                      {card.price}
                    </strong>
                  </div>
                  <h4 className="pm-ds-format-title">{card.title}</h4>
                  <p className="pm-ds-format-desc">{card.desc}</p>
                  <span className="pm-ds-format-cta">
                    <span>Ver detalhes e entregáveis</span>
                    <SolarIcon name="arrow-right-linear" size={16} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESSO EM 4 PASSOS (Página 12) */}
        <section
          id="como-funciona"
          className="pm-ds-section pm-ds-surface-pure"
          aria-labelledby="heading-processo"
        >
          <div className="pm-container">
            <div className="pm-ds-section-head">
              <div>
                <span className="pm-ds-label">COMO TRABALHAMOS</span>
                <h2 id="heading-processo" className="pm-ds-h2">
                  Método direto, sem complicar.
                </h2>
              </div>
              <p className="pm-ds-section-sub">
                Você fala direto com quem projeta e programa, acompanha a
                prévia visual e recebe tudo publicado no seu nome.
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

        {/* SOBRE + REGRAS CLARAS (Página 12) */}
        <section
          id="sobre"
          className="pm-ds-section pm-ds-surface-white"
          aria-labelledby="heading-sobre"
        >
          <div className="pm-container pm-ds-about-grid">
            <div className="pm-ds-about-copy">
              <span className="pm-ds-label">SOBRE A PAGE MASTER</span>
              <MasterFrame tone="blue" size="sm" className="pm-ds-about-frame">
                <h2 id="heading-sobre" className="pm-ds-about-title">
                  Design bonito é importante.
                  <br />
                  <span className="pm-ds-accent">Funcionar é essencial.</span>
                </h2>
              </MasterFrame>
              <p className="pm-ds-about-text">
                Na Page Master, cada projeto começa entendendo o negócio antes
                de pensar na interface. O objetivo é construir ferramentas
                digitais bonitas, simples de usar e realmente úteis para quem
                contrata.
              </p>
              <p className="pm-ds-about-meta">
                Atendimento em Uberlândia (MG) e todo o Brasil · Código em HTML
                ou Next.js com hospedagem no Netlify ou Cloudflare.
              </p>
            </div>

            <div className="pm-ds-rules-grid">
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

        {/* CTA FINAL — Azul Profundo #082B66 (Página 2 & 12) */}
        <section
          id="contato"
          className="pm-ds-section pm-ds-surface-pure"
          aria-labelledby="heading-cta-final"
        >
          <div className="pm-container">
            <div className="pm-ds-cta-banner">
              <div className="pm-ds-cta-copy">
                <span className="pm-ds-cta-label">DIGITAL QUE TRABALHA.</span>
                <h2 id="heading-cta-final" className="pm-ds-cta-title">
                  Sites, sistemas e automações sob medida.
                </h2>
                <p className="pm-ds-cta-sub">
                  Vamos transformar a sua ideia em uma solução digital que
                  realmente funciona?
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
                <a
                  href={SIMULATOR_URL}
                  className="pm-ds-btn pm-ds-btn-outline-on-dark"
                >
                  <span>Simular orçamento</span>
                </a>
              </div>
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
