'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import { WHATSAPP_URL, webSystems } from '../lib/siteData';

gsap.registerPlugin(ScrollTrigger);

const BOOKING_SLOTS = ['09:00', '10:30', '14:00', '15:30', '17:00', '19:00'];

const INITIAL_CATALOG = [
  { id: 'c1', name: 'Consulta / Avaliação Inicial', price: 'R$ 180', active: true },
  { id: 'c2', name: 'Combo Mensal Completo', price: 'R$ 420', active: true },
  { id: 'c3', name: 'Atendimento Express', price: 'R$ 120', active: false },
];

export default function SystemsSection({ onSelectPackage }) {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(webSystems[0].id);
  const [selectedSlot, setSelectedSlot] = useState('14:00');
  const [catalogItems, setCatalogItems] = useState(INITIAL_CATALOG);
  const [storeMode, setStoreMode] = useState('whatsapp');
  const [lpStack, setLpStack] = useState('nextjs');
  const { prefersReducedMotion } = useSmoothScroll();

  const activeSystem =
    webSystems.find((item) => item.id === activeId) || webSystems[0];

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const rows = sectionRef.current.querySelectorAll('[data-system-row]');
      if (rows.length) {
        gsap.from(rows, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: rows[0],
            start: 'top 85%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const toggleCatalogItem = (id) => {
    setCatalogItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      )
    );
  };

  const renderSpecimenCanvas = () => {
    if (activeId === 'sistemas-sob-medida') {
      return (
        <>
          <div className="pm-specimen-topbar">
            <span className="pm-specimen-route">
              <SolarIcon name="calendar-linear" size={16} />
              <span>/agendamento · Teste aqui</span>
            </span>
            <span className="pm-specimen-badge">24h no celular</span>
          </div>

          <div className="pm-specimen-canvas">
            <div className="pm-specimen-canvas-head">
              <h3>Agendamento online sem comissão</h3>
              <span>Toque para testar</span>
            </div>

            <div
              className="pm-ui-slot-grid"
              role="group"
              aria-label="Horários disponíveis de exemplo"
            >
              {BOOKING_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  className="pm-ui-slot-btn tabular"
                  aria-pressed={selectedSlot === slot}
                  onClick={() => setSelectedSlot(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>

            <div className="pm-ui-live-note" role="status" aria-live="polite">
              <span>
                Horário escolhido: <strong className="tabular">{selectedSlot}</strong>.
                A confirmação segue pronta para o seu WhatsApp.
              </span>
            </div>
          </div>
        </>
      );
    }

    if (activeId === 'lojas-catalogos') {
      const activeCount = catalogItems.filter((item) => item.active).length;

      return (
        <>
          <div className="pm-specimen-topbar">
            <span className="pm-specimen-route">
              <SolarIcon name="shop-2-linear" size={16} />
              <span>/painel-admin · Teste aqui</span>
            </span>
            <span className="pm-specimen-badge tabular">
              {activeCount}/{catalogItems.length} ativos
            </span>
          </div>

          <div className="pm-specimen-canvas">
            <div className="pm-specimen-canvas-head">
              <h3>Painel do lojista</h3>
              <span>{storeMode === 'whatsapp' ? 'R$ 950' : 'R$ 1.300'}</span>
            </div>

            <div className="pm-ui-admin-rows">
              {catalogItems.map((item) => (
                <div key={item.id} className="pm-ui-admin-row">
                  <div className="pm-ui-admin-item">
                    <span className="pm-ui-admin-name">{item.name}</span>
                    <span className="pm-ui-admin-price tabular">
                      {item.price}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="pm-ui-toggle-btn"
                    aria-pressed={item.active}
                    onClick={() => toggleCatalogItem(item.id)}
                  >
                    {item.active ? 'Ativo na loja' : 'Pausado'}
                  </button>
                </div>
              ))}
            </div>

            <div className="pm-ui-live-note">
              <span>
                Fechamento:{' '}
                <strong>
                  {storeMode === 'whatsapp'
                    ? 'Carrinho no WhatsApp (R$ 950)'
                    : 'Checkout PIX e cartão (R$ 1.300)'}
                </strong>
              </span>
              <button
                type="button"
                className="pm-ui-toggle-btn"
                aria-pressed={storeMode === 'checkout'}
                onClick={() =>
                  setStoreMode((prev) =>
                    prev === 'whatsapp' ? 'checkout' : 'whatsapp'
                  )
                }
              >
                {storeMode === 'whatsapp'
                  ? 'Ver modo PIX/Cartão'
                  : 'Voltar para WhatsApp'}
              </button>
            </div>
          </div>
        </>
      );
    }

    if (activeId === 'landing-pages') {
      const isNext = lpStack === 'nextjs';

      return (
        <>
          <div className="pm-specimen-topbar">
            <span className="pm-specimen-route">
              <SolarIcon name="bolt-circle-linear" size={16} />
              <span>/landing-page · Comparativo</span>
            </span>
            <span className="pm-specimen-badge">
              {isNext ? 'Next.js · R$ 790' : 'HTML · R$ 490'}
            </span>
          </div>

          <div className="pm-specimen-canvas">
            <div className="pm-specimen-canvas-head">
              <h3>O que entra na entrega</h3>
              <button
                type="button"
                className="pm-ui-toggle-btn"
                aria-pressed={isNext}
                onClick={() =>
                  setLpStack((prev) => (prev === 'nextjs' ? 'html' : 'nextjs'))
                }
              >
                {isNext ? 'Comparar HTML (R$ 490)' : 'Comparar Next.js (R$ 790)'}
              </button>
            </div>

            <div className="pm-ui-telemetry-list">
              <div className="pm-ui-telemetry-cell">
                <span className="pm-ui-telemetry-key">Textos da página</span>
                <span className="pm-ui-telemetry-val">
                  {isNext ? 'Áudio de 10 min' : 'Textos do cliente'}
                </span>
              </div>
              <div className="pm-ui-telemetry-cell">
                <span className="pm-ui-telemetry-key">Prazo máximo</span>
                <span className="pm-ui-telemetry-val tabular">
                  {isNext ? 'Até 7 dias úteis' : 'Até 5 dias úteis'}
                </span>
              </div>
              <div className="pm-ui-telemetry-cell">
                <span className="pm-ui-telemetry-key">Rastreamento Ads</span>
                <span className="pm-ui-telemetry-val">
                  {isNext ? 'Pixel Meta + GTM' : 'Botão WhatsApp'}
                </span>
              </div>
              <div className="pm-ui-telemetry-cell">
                <span className="pm-ui-telemetry-key">Domínio .com.br</span>
                <span className="pm-ui-telemetry-val">
                  {isNext ? '1º ano incluso' : 'Conectado no seu nome'}
                </span>
              </div>
            </div>
          </div>
        </>
      );
    }

    return (
      <>
        <div className="pm-specimen-topbar">
          <span className="pm-specimen-route">
            <SolarIcon name="server-square-linear" size={16} />
            <span>/publicacao · Seu CPF ou CNPJ</span>
          </span>
          <span className="pm-specimen-badge">Next.js · R$ 1.190</span>
        </div>

        <div className="pm-specimen-canvas">
          <div className="pm-specimen-canvas-head">
            <h3>Resumo da entrega</h3>
            <span>Até 10 dias úteis</span>
          </div>

          <div className="pm-ui-telemetry-list">
            <div className="pm-ui-telemetry-cell">
              <span className="pm-ui-telemetry-key">Estrutura</span>
              <span className="pm-ui-telemetry-val">Até 5 páginas Next.js</span>
            </div>
            <div className="pm-ui-telemetry-cell">
              <span className="pm-ui-telemetry-key">Hospedagem</span>
              <span className="pm-ui-telemetry-val">Netlify / Cloudflare</span>
            </div>
            <div className="pm-ui-telemetry-cell">
              <span className="pm-ui-telemetry-key">Titularidade</span>
              <span className="pm-ui-telemetry-val">Domínio no seu nome</span>
            </div>
            <div className="pm-ui-telemetry-cell">
              <span className="pm-ui-telemetry-key">Mensalidade</span>
              <span className="pm-ui-telemetry-val">Nenhuma obrigatória</span>
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="sistemas"
      className="pm-section pm-section-white"
      aria-labelledby="heading-sistemas"
    >
      <div className="pm-container">
        <div className="pm-section-header">
          <div id="heading-sistemas">
            <SplitHeading
              as="h2"
              className="pm-section-title"
              text="Sistemas e páginas feitos para abrir rápido no celular e gerar conversas."
            />
          </div>
          <p className="pm-section-summary">
            Eu programo o projeto do zero, sem plugins pesados nem aluguel
            mensal. Escolha abaixo o formato que atende o seu negócio.
          </p>
        </div>

        <div className="pm-systems-shell">
          <div
            className="pm-systems-list"
            role="tablist"
            aria-label="Tipos de projeto da PageMaster"
          >
            {webSystems.map((item) => {
              const isSelected = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-system-row=""
                  className={`pm-system-row${isSelected ? ' is-active' : ''}`}
                  onClick={() => setActiveId(item.id)}
                >
                  <span className="pm-system-icon" aria-hidden="true">
                    <SolarIcon name={item.icon} size={22} />
                  </span>

                  <span className="pm-system-row-body">
                    <span className="pm-system-row-stack">{item.stack}</span>
                    <span className="pm-system-row-title">{item.title}</span>
                    <span className="pm-system-row-summary">{item.summary}</span>
                  </span>

                  <span className="pm-system-row-price tabular">
                    {item.priceHint}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="pm-specimen-frame"
            role="tabpanel"
            aria-label={`Detalhes interativos: ${activeSystem.title}`}
          >
            {renderSpecimenCanvas()}

            <div className="pm-specimen-foot">
              <ul className="pm-specimen-bullets">
                {activeSystem.bullets.map((bullet) => (
                  <li key={bullet}>
                    <SolarIcon name="check-read-linear" size={18} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="pm-specimen-actions">
                <button
                  type="button"
                  className="pm-btn pm-btn-cobalt"
                  onClick={() => onSelectPackage(activeSystem.packageValue)}
                >
                  <span>Pedir este formato</span>
                  <SolarIcon name="arrow-right-linear" size={17} />
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-btn pm-btn-wa-light"
                >
                  <SolarIcon name="chat-round-dots-linear" size={17} />
                  <span>Tirar dúvida no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
