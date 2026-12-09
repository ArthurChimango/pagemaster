'use client';

import { useRef, useState } from 'react';
import SplitHeading from './SplitHeading';
import SolarIcon from './SolarIcon';
import {
  SIMULATOR_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  acquisitionOptions,
  buildWhatsAppUrl,
  packageSelectOptions,
} from '../lib/siteData';

export default function ContactSection({ selectedPackage, selectionStamp }) {
  const [nome, setNome] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [customServico, setCustomServico] = useState({
    value: 'LP Express 7 Dias (Next.js) - R$ 790',
    stamp: -1,
  });
  const [anuncia, setAnuncia] = useState(acquisitionOptions[0]);
  const [mensagem, setMensagem] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState('');
  const errorSummaryRef = useRef(null);

  const servico =
    selectedPackage && selectionStamp > customServico.stamp
      ? selectedPackage
      : customServico.value;

  const validate = () => {
    const nextErrors = {};
    if (!nome.trim()) {
      nextErrors.nome = 'Coloque seu nome para eu saber como te chamar.';
    }
    if (!mensagem.trim() || mensagem.trim().length < 6) {
      nextErrors.mensagem =
        'Conte em poucas palavras o seu ramo e o que precisa no site ou sistema.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedNotice('');
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setErrors({});
    const lines = [
      `Olá, PageMaster! Meu nome é *${nome.trim()}*.`,
      empresa.trim() ? `*Empresa / Nicho:* ${empresa.trim()}` : '',
      `*Pacote de interesse:* ${servico}`,
      `*Momento atual:* ${anuncia}`,
      `*Sobre o projeto:* ${mensagem.trim()}`,
      '',
      'Quero verificar disponibilidade de vaga para começar.',
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmittedNotice(
      'Abri sua mensagem pronta no WhatsApp em outra aba. Se o navegador bloqueou, use o botão direto ao lado.'
    );
  };

  const errorEntries = Object.entries(errors);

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
            <span>Atendimento direto · até 6 vagas/mês</span>
          </div>

          <div id="heading-contato">
            <SplitHeading
              as="h2"
              className="pm-section-title"
              text="Me conte o que você vende. Eu indico o formato certo."
            />
          </div>

          <p>
            Preencha ao lado para abrir o WhatsApp com sua mensagem pronta e o
            pacote escolhido. Se preferir, mande um áudio direto no{' '}
            <strong className="tabular">{WHATSAPP_DISPLAY}</strong>. Atendo
            Uberlândia (MG) e todo o Brasil.
          </p>

          <div className="pm-contact-links">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-btn pm-btn-light"
            >
              <SolarIcon name="chat-round-dots-linear" size={18} />
              <span>WhatsApp direto: {WHATSAPP_DISPLAY}</span>
              <SolarIcon name="arrow-right-up-linear" size={17} />
            </a>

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
          aria-label="Formulário de contato rápido para WhatsApp"
        >
          {selectedPackage && selectionStamp > 0 && (
            <div className="pm-form-banner" role="status">
              <SolarIcon name="check-circle-linear" size={18} />
              <span>Pacote selecionado: {servico}</span>
            </div>
          )}

          {errorEntries.length > 0 && (
            <div
              ref={errorSummaryRef}
              tabIndex={-1}
              role="alert"
              className="pm-form-error-summary"
            >
              <strong>Verifique os campos antes de enviar:</strong>
              <ul>
                {errorEntries.map(([fieldId, msg]) => (
                  <li key={fieldId}>
                    <a
                      href={`#contato-${fieldId}`}
                      style={{ textDecoration: 'underline' }}
                    >
                      {msg}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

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
                  if (errors.nome) setErrors((prev) => ({ ...prev, nome: '' }));
                }}
                placeholder="Como posso te chamar?"
                autoComplete="name"
                aria-invalid={Boolean(errors.nome)}
                aria-describedby={errors.nome ? 'erro-nome' : undefined}
                required
              />
              {errors.nome && (
                <span id="erro-nome" className="pm-field-error">
                  {errors.nome}
                </span>
              )}
            </div>

            <div className="pm-field">
              <label htmlFor="contato-empresa">Empresa ou ramo</label>
              <input
                id="contato-empresa"
                name="empresa"
                type="text"
                value={empresa}
                onChange={(event) => setEmpresa(event.target.value)}
                placeholder="Ex.: Clínica, restaurante, loja..."
                autoComplete="organization"
              />
            </div>
          </div>

          <div className="pm-field">
            <label htmlFor="contato-servico">Pacote de interesse</label>
            <select
              id="contato-servico"
              name="servico"
              value={servico}
              onChange={(event) =>
                setCustomServico({
                  value: event.target.value,
                  stamp: selectionStamp,
                })
              }
              required
            >
              {packageSelectOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="pm-field">
            <label htmlFor="contato-anuncia">
              Como você capta clientes hoje?
            </label>
            <select
              id="contato-anuncia"
              name="anuncia"
              value={anuncia}
              onChange={(event) => setAnuncia(event.target.value)}
              required
            >
              {acquisitionOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="pm-field">
            <label htmlFor="contato-mensagem">Sobre o seu projeto</label>
            <textarea
              id="contato-mensagem"
              name="mensagem"
              rows={4}
              value={mensagem}
              onChange={(event) => {
                setMensagem(event.target.value);
                if (errors.mensagem) {
                  setErrors((prev) => ({ ...prev, mensagem: '' }));
                }
              }}
              placeholder="Conte o que você vende e se precisa de página, loja ou sistema (agendamento / cardápio)..."
              aria-invalid={Boolean(errors.mensagem)}
              aria-describedby={errors.mensagem ? 'erro-mensagem' : undefined}
              required
            />
            {errors.mensagem && (
              <span id="erro-mensagem" className="pm-field-error">
                {errors.mensagem}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="pm-btn pm-btn-cobalt"
            style={{ width: '100%' }}
          >
            <SolarIcon name="chat-round-dots-linear" size={18} />
            <span>Enviar resumo no WhatsApp</span>
            <SolarIcon name="arrow-right-up-linear" size={17} />
          </button>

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
