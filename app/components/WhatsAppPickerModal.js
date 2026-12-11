'use client';

import { useEffect } from 'react';
import SolarIcon from './SolarIcon';
import {
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  buildWhatsAppUrl,
  getProductFocusById,
  productFocusOptions,
} from '../lib/siteData';

export default function WhatsAppPickerModal({
  isOpen,
  activeFocus = 'all',
  onClose,
}) {
  const currentFocus = getProductFocusById(activeFocus);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const fallbackHref = currentFocus
    ? buildWhatsAppUrl(currentFocus.whatsappMessage)
    : WHATSAPP_URL;

  return (
    <div
      className="pm-wa-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="pm-wa-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-wa-modal-title"
      >
        <div className="pm-wa-modal-header">
          <div>
            <span className="pm-wa-modal-badge">
              <SolarIcon name="chat-round-dots-linear" size={14} />
              <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
            </span>
            <h2 id="pm-wa-modal-title" className="pm-wa-modal-title">
              {currentFocus
                ? `Qual opção de ${currentFocus.shortLabel} você quer?`
                : 'Qual projeto você quer fechar no WhatsApp?'}
            </h2>
            <p className="pm-wa-modal-sub">
              Clique na opção desejada. A mensagem já abre pronta no WhatsApp
              com o produto e o valor certos.
            </p>
          </div>

          <button
            type="button"
            className="pm-wa-modal-close"
            onClick={onClose}
            aria-label="Fechar seleção de WhatsApp"
          >
            <SolarIcon name="close-circle-linear" size={24} />
          </button>
        </div>

        <div className="pm-wa-modal-body">
          {currentFocus ? (
            <div className="pm-wa-choice-list">
              {currentFocus.whatsappChoices.map((choice) => (
                <a
                  key={choice.id}
                  href={buildWhatsAppUrl(choice.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pm-wa-choice-card"
                  onClick={onClose}
                >
                  <div className="pm-wa-choice-top">
                    <strong>{choice.title}</strong>
                    <span className="pm-wa-choice-price tabular">
                      {choice.price}
                    </span>
                  </div>
                  <p className="pm-wa-choice-summary">{choice.summary}</p>
                  <span className="pm-wa-choice-cta">
                    <span>Enviar mensagem desta opção</span>
                    <SolarIcon name="arrow-right-up-linear" size={15} />
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <div className="pm-wa-groups">
              {productFocusOptions.map((group) => (
                <div key={group.id} className="pm-wa-group">
                  <span className="pm-wa-group-label">{group.shortLabel}</span>
                  <div className="pm-wa-choice-list">
                    {group.whatsappChoices.map((choice) => (
                      <a
                        key={choice.id}
                        href={buildWhatsAppUrl(choice.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pm-wa-choice-card pm-wa-choice-card--compact"
                        onClick={onClose}
                      >
                        <div className="pm-wa-choice-top">
                          <strong>{choice.title}</strong>
                          <span className="pm-wa-choice-price tabular">
                            {choice.price}
                          </span>
                        </div>
                        <p className="pm-wa-choice-summary">{choice.summary}</p>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pm-wa-modal-footer">
          <a
            href={fallbackHref}
            target="_blank"
            rel="noopener noreferrer"
            className="pm-wa-modal-fallback"
            onClick={onClose}
          >
            <span>
              {currentFocus
                ? 'Estou em dúvida entre as opções (falar no WhatsApp)'
                : 'Quero tirar uma dúvida geral no WhatsApp'}
            </span>
            <SolarIcon name="arrow-right-up-linear" size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
