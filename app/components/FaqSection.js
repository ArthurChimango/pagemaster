'use client';

import { useMemo, useState } from 'react';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import {
  SIMULATOR_URL,
  WHATSAPP_URL,
  buildWhatsAppUrl,
  faqs,
  getProductFocusById,
} from '../lib/siteData';

export default function FaqSection({
  activeFocus = 'all',
  onSelectFocus,
  onOpenWhatsApp,
}) {
  const [openQuestion, setOpenQuestion] = useState(faqs[0].question);

  const currentFocus = getProductFocusById(activeFocus);
  const whatsAppHref = currentFocus
    ? buildWhatsAppUrl(currentFocus.whatsappMessage)
    : WHATSAPP_URL;

  const visibleFaqs = useMemo(() => {
    if (!currentFocus) return faqs;
    return currentFocus.faqIndices
      .map((i) => faqs[i])
      .filter(Boolean);
  }, [currentFocus]);

  const effectiveOpenQuestion = visibleFaqs.some(
    (item) => item.question === openQuestion
  )
    ? openQuestion
    : openQuestion === ''
      ? ''
      : visibleFaqs[0]?.question || '';

  const handleToggle = (question) => {
    setOpenQuestion((prev) => (prev === question ? '' : question));
  };

  return (
    <section
      id="faq"
      className="pm-section pm-section-white"
      aria-labelledby="heading-faq"
    >
      <div className="pm-container pm-faq-layout">
        <div className="pm-faq-aside">
          <div id="heading-faq">
            <SplitHeading
              as="h2"
              className="pm-section-title"
              text="Respostas diretas antes de fechar."
            />
          </div>
          <p>
            {currentFocus
              ? `Mostrando as principais dúvidas sobre ${currentFocus.shortLabel}: entrega, domínio, pagamento, uso do código e suporte.`
              : 'As perguntas que mais aparecem antes de aprovar um projeto: tecnologia, domínio, pagamento, uso do código e suporte.'}
          </p>
          <div className="pm-faq-aside-actions">
            {onOpenWhatsApp ? (
              <button
                type="button"
                className="pm-btn pm-btn-wa-light"
                onClick={onOpenWhatsApp}
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>Tirar dúvida no WhatsApp</span>
              </button>
            ) : (
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-btn pm-btn-wa-light"
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>Tirar dúvida no WhatsApp</span>
              </a>
            )}
            {currentFocus && onSelectFocus ? (
              <button
                type="button"
                className="pm-btn pm-btn-outline-light"
                onClick={() => onSelectFocus('all')}
              >
                <span>Ver todas as dúvidas</span>
              </button>
            ) : (
              <a href={SIMULATOR_URL} className="pm-btn pm-btn-outline-light">
                <span>Simular orçamento</span>
              </a>
            )}
          </div>
        </div>

        <div className="pm-faq-list">
          {visibleFaqs.map((item, idx) => {
            const isOpen = effectiveOpenQuestion === item.question;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-trigger-${idx}`;

            return (
              <div
                key={item.question}
                className={`pm-faq-item${isOpen ? ' is-open' : ''}`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="pm-faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.question)}
                  >
                    <span>{item.question}</span>
                    <span className="pm-faq-icon" aria-hidden="true">
                      <SolarIcon name="alt-arrow-down-linear" size={18} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="pm-faq-panel"
                >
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
  );
}
