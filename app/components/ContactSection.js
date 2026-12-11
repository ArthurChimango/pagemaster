'use client';

import { useEffect, useState } from 'react';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import {
  SIMULATOR_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  acquisitionOptions,
  buildWhatsAppUrl,
  getProductFocusById,
  packageSelectOptions,
  timelineOptions,
} from '../lib/siteData';

export default function ContactSection({
  activeFocus = 'all',
  selectedPackage,
  selectionStamp,
  onOpenWhatsApp,
}) {
  const [step, setStep] = useState(1);
  const [customServico, setCustomServico] = useState({
    value: 'Filtro WhatsApp Base (LP + Triagem) - R$ 890',
    stamp: -1,
  });
  const [anuncia, setAnuncia] = useState(acquisitionOptions[0]);
  const [prazo, setPrazo] = useState(timelineOptions[0]);
  const [nome, setNome] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [erroNome, setErroNome] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  const currentFocus = getProductFocusById(activeFocus);

  useEffect(() => {
    if (selectedPackage && selectionStamp > 0) {
      setStep(2);
    }
  }, [selectedPackage, selectionStamp]);

  const servico =
    selectedPackage && selectionStamp > customServico.stamp
      ? selectedPackage
      : customServico.value;

  const previewLines = [
    `Olá, PageMaster! Meu nome é *${nome.trim() || '[Seu nome]'}*.`,
    empresa.trim() ? `*Empresa / Nicho:* ${empresa.trim()}` : '',
    `*Projeto:* ${servico}`,
    `*Captação atual:* ${anuncia}`,
    `*Prazo desejado:* ${prazo}`,
    '',
    'Quero verificar disponibilidade de vaga para começar.',
  ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));

  const handleSelectServico = (option) => {
    setCustomServico({ value: option, stamp: selectionStamp });
    setStep(2);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!nome.trim()) {
      setErroNome('Coloque seu nome para abrir a ficha pronta no WhatsApp.');
      return;
    }
    setErroNome('');
    const url = buildWhatsAppUrl(previewLines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmittedNotice(
      'Abri sua ficha qualificada no WhatsApp em outra aba. Se o navegador bloqueou, use o botão direto ao lado.'
    );
  };

  return (
    <section
      id="contato"
      className="pm-section pm-section-cobalt surface-cobalt"
      aria-labelledby="heading-contato"
    >
      <div className="pm-container pm-contact-grid">
        <div className="pm-contact-copy">
          <div className="pm-contact-availability">
            <span className="pm-availability-dot" aria-hidden="true" />
            <span>Filtro WhatsApp ao vivo · até 6 vagas/mês</span>
          </div>

          <div id="heading-contato">
            <SplitHeading
              as="h2"
              className="pm-section-title"
              text="Teste na prática como seu cliente chega pronto no WhatsApp."
            />
          </div>

          <p>
            Responda em 3 cliques ao lado e veja a ficha organizada antes mesmo
            de abrir a conversa no{' '}
            <strong className="tabular">{WHATSAPP_DISPLAY}</strong>. É exatamente
            esse modelo de triagem que eu monto para o seu negócio no{' '}
            <strong>PageMaster Filtro WhatsApp</strong>.
          </p>

          <div className="pm-contact-links">
            {onOpenWhatsApp ? (
              <button
                type="button"
                className="pm-btn pm-btn-light"
                onClick={onOpenWhatsApp}
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>WhatsApp direto: {WHATSAPP_DISPLAY}</span>
                <SolarIcon name="arrow-right-up-linear" size={17} />
              </button>
            ) : (
              <a
                href={
                  currentFocus
                    ? buildWhatsAppUrl(currentFocus.whatsappMessage)
                    : WHATSAPP_URL
                }
                target="_blank"
                rel="noopener noreferrer"
                className="pm-btn pm-btn-light"
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>WhatsApp direto: {WHATSAPP_DISPLAY}</span>
                <SolarIcon name="arrow-right-up-linear" size={17} />
              </a>
            )}

            <a href={SIMULATOR_URL} className="pm-btn pm-btn-outline-dark">
              <SolarIcon name="calculator-minimalistic-linear" size={18} />
              <span>Simular orçamento</span>
            </a>
          </div>
        </div>

        <form
          className="pm-contact-form-card"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Qualificador rápido em 3 passos para WhatsApp"
        >
          <div className="pm-qual-header">
            <span className="pm-qual-badge">
              <SolarIcon name="bolt-circle-linear" size={15} />
              <span>Filtro WhatsApp · 3 cliques</span>
            </span>
            <div className="pm-qual-steps" role="tablist" aria-label="Passos da triagem">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`pm-qual-step-btn${step === num ? ' is-active' : ''}${
                    step > num ? ' is-done' : ''
                  }`}
                  onClick={() => setStep(num)}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {selectedPackage && selectionStamp > 0 && (
            <div className="pm-form-banner" role="status">
              <SolarIcon name="check-circle-linear" size={18} />
              <span>Pacote selecionado: {servico}</span>
            </div>
          )}

          {step === 1 && (
            <div className="pm-qual-pane">
              <h3 className="pm-qual-title">1. Qual formato faz mais sentido para você?</h3>
              <p className="pm-qual-sub">Clique em uma opção para avançar.</p>
              <div className="pm-qual-grid">
                {packageSelectOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`pm-qual-opt${servico === option ? ' is-selected' : ''}`}
                    onClick={() => handleSelectServico(option)}
                  >
                    <span>{option}</span>
                    <SolarIcon name="arrow-right-linear" size={15} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="pm-qual-pane">
              <h3 className="pm-qual-title">2. Como você capta clientes hoje e qual o prazo?</h3>

              <div className="pm-qual-group">
                <span className="pm-qual-label">Captação atual</span>
                <div className="pm-qual-pills">
                  {acquisitionOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`pm-qual-pill${anuncia === option ? ' is-selected' : ''}`}
                      onClick={() => setAnuncia(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pm-qual-group">
                <span className="pm-qual-label">Quando quer colocar no ar?</span>
                <div className="pm-qual-pills">
                  {timelineOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`pm-qual-pill${prazo === option ? ' is-selected' : ''}`}
                      onClick={() => setPrazo(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pm-qual-nav">
                <button
                  type="button"
                  className="pm-btn pm-btn-outline-light"
                  onClick={() => setStep(1)}
                >
                  Voltar
                </button>
                <button
                  type="button"
                  className="pm-btn pm-btn-cobalt"
                  onClick={() => setStep(3)}
                >
                  <span>Ver ficha pronta</span>
                  <SolarIcon name="arrow-right-linear" size={17} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="pm-qual-pane">
              <h3 className="pm-qual-title">3. Só falta seu nome para enviar no WhatsApp</h3>

              <div className="pm-field-grid">
                <div className="pm-field">
                  <label htmlFor="contato-nome">Seu nome</label>
                  <input
                    id="contato-nome"
                    name="nome"
                    type="text"
                    value={nome}
                    onChange={(event) => {
                      setNome(event.target.value);
                      if (erroNome) setErroNome('');
                    }}
                    placeholder="Como posso te chamar?"
                    autoComplete="name"
                    aria-invalid={Boolean(erroNome)}
                    required
                  />
                  {erroNome && <span className="pm-field-error">{erroNome}</span>}
                </div>

                <div className="pm-field">
                  <label htmlFor="contato-empresa">Empresa ou ramo (opcional)</label>
                  <input
                    id="contato-empresa"
                    name="empresa"
                    type="text"
                    value={empresa}
                    onChange={(event) => setEmpresa(event.target.value)}
                    placeholder="Ex.: Clínica, loja, arquitetura..."
                    autoComplete="organization"
                  />
                </div>
              </div>

              <div className="pm-qual-preview" aria-label="Prévia da ficha que será enviada no WhatsApp">
                <span className="pm-qual-preview-label">Prévia da ficha pronta no WhatsApp</span>
                <pre>{previewLines.join('\n')}</pre>
              </div>

              <div className="pm-qual-nav">
                <button
                  type="button"
                  className="pm-btn pm-btn-outline-light"
                  onClick={() => setStep(2)}
                >
                  Voltar
                </button>
                <button type="submit" className="pm-btn pm-btn-cobalt" style={{ flex: 1 }}>
                  <SolarIcon name="chat-round-dots-linear" size={18} />
                  <span>Abrir ficha no WhatsApp</span>
                  <SolarIcon name="arrow-right-up-linear" size={17} />
                </button>
              </div>
            </div>
          )}

          {submittedNotice && (
            <div className="pm-form-status" role="status" aria-live="polite">
              {submittedNotice}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
