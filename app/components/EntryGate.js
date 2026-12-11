'use client';

import Image from 'next/image';
import SolarIcon from './SolarIcon';
import {
  BRAND_LOGOS,
  SIMULATOR_URL,
  WHATSAPP_URL,
  productFocusOptions,
} from '../lib/siteData';

export default function EntryGate({ onSelectFocus }) {
  return (
    <section
      className="pm-entry surface-cobalt"
      aria-labelledby="heading-entry"
    >
      <div className="pm-hero-grid-bg" aria-hidden="true" />
      <div className="pm-hero-glow" aria-hidden="true" />

      <div className="pm-container pm-entry-shell">
        <header className="pm-entry-topbar">
          <Image
            src={BRAND_LOGOS.horizontalDark}
            alt="PageMaster"
            width={168}
            height={38}
            priority
            className="pm-entry-logo"
          />

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pm-entry-wa-link"
          >
            <SolarIcon name="chat-round-dots-linear" size={16} />
            <span>WhatsApp direto</span>
          </a>
        </header>

        <div className="pm-entry-body">
          <div className="pm-entry-pill">
            <span>A partir de R$ 490</span>
            <span aria-hidden="true">·</span>
            <span>Pronto em 5 a 10 dias</span>
            <span aria-hidden="true">·</span>
            <span>Sem mensalidade</span>
          </div>

          <h1 id="heading-entry" className="pm-entry-title">
            O que você quer criar para o seu negócio?
          </h1>

          <p className="pm-entry-lead">
            Escolha uma opção abaixo. O site abre apenas as informações,
            exemplos reais e o valor exato daquele projeto, já pronto para você
            chamar no WhatsApp.
          </p>

          <div
            className="pm-entry-card"
            role="group"
            aria-label="Escolha o tipo de projeto"
          >
            <div className="pm-entry-card-head">
              <span className="pm-entry-card-badge">
                <SolarIcon name="bolt-circle-linear" size={15} />
                <span>Passo 1 de 1 · Selecione para abrir</span>
              </span>
            </div>

            <div className="pm-entry-options">
              {productFocusOptions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="pm-entry-opt"
                  onClick={() => onSelectFocus(item.id)}
                >
                  <span className="pm-entry-opt-icon" aria-hidden="true">
                    <SolarIcon name={item.icon} size={22} />
                  </span>

                  <span className="pm-entry-opt-copy">
                    <span className="pm-entry-opt-row">
                      <strong>{item.shortLabel}</strong>
                      <span className="pm-entry-opt-price tabular">
                        {item.priceHint}
                      </span>
                    </span>
                    <span className="pm-entry-opt-desc">{item.shortDesc}</span>
                  </span>

                  <span className="pm-entry-opt-arrow" aria-hidden="true">
                    <SolarIcon name="arrow-right-linear" size={19} />
                  </span>
                </button>
              ))}
            </div>

            <div className="pm-entry-card-footer">
              <button
                type="button"
                className="pm-entry-secondary-btn"
                onClick={() => onSelectFocus('all')}
              >
                <span>Ver todos os serviços do site</span>
              </button>

              <a href={SIMULATOR_URL} className="pm-entry-secondary-link">
                <SolarIcon name="calculator-minimalistic-linear" size={16} />
                <span>Simular orçamento</span>
              </a>
            </div>
          </div>

          <p className="pm-entry-footnote">
            <SolarIcon name="shield-check-linear" size={16} />
            <span>
              Pagamento 50/50 após a prévia ou integral · Domínio .com.br e
              hospedagem no Netlify ou Cloudflare no seu nome
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
