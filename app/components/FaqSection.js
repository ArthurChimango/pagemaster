'use client';

import { useState } from 'react';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import { SIMULATOR_URL, WHATSAPP_URL, faqs } from '../lib/siteData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="pm-section pm-section-paper"
      aria-labelledby="heading-faq"
    >
      <div className="pm-container pm-faq-layout">
        <div className="pm-faq-aside">
          <div id="heading-faq">
            <SplitHeading
              as="h2"
              className="pm-section-title"
              text="Respostas diretas antes de fecharmos."
            />
          </div>
          <p>
            Tudo o que costuma surgir antes de aprovar o projeto — tecnologia,
            domínio, pagamento, propriedade intelectual e suporte pós-entrega.
          </p>
          <div className="pm-faq-aside-actions">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-btn pm-btn-wa-light"
            >
              <SolarIcon name="chat-round-dots-linear" size={18} />
              <span>Tirar dúvida no WhatsApp</span>
            </a>
            <a href={SIMULATOR_URL} className="pm-btn pm-btn-outline-light">
              <span>Simular orçamento</span>
            </a>
          </div>
        </div>

        <div className="pm-faq-list">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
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
                    onClick={() => handleToggle(idx)}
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
