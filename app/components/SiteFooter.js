'use client';

import Link from 'next/link';
import BrandLogo from './BrandLogo';
import SolarIcon from './SolarIcon';
import {
  INSTAGRAM_URL,
  SIMULATOR_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../lib/siteData';

export default function SiteFooter() {
  return (
    <footer className="pm-ds-footer">
      <div className="pm-container">
        <div className="pm-ds-footer-top">
          <div className="pm-ds-footer-brand">
            <Link href="/" aria-label="Page Master, início">
              <BrandLogo variant="horizontal" tone="negative" size="md" />
            </Link>
            <p className="pm-ds-footer-tagline">
              Arquitetura digital para negócios.
            </p>
            <p className="pm-ds-footer-desc">
              Sites, landing pages, lojas online e sistemas sob medida em HTML
              ou Next.js, com hospedagem no Netlify ou Cloudflare no seu nome.
              Atendimento em Uberlândia (MG) e todo o Brasil.
            </p>
          </div>

          <div className="pm-ds-footer-col">
            <h3>Menu</h3>
            <ul>
              <li>
                <Link href="/#solucoes">Soluções</Link>
              </li>
              <li>
                <Link href="/#projetos">Projetos reais</Link>
              </li>
              <li>
                <Link href="/#como-funciona">Como funciona</Link>
              </li>
              <li>
                <Link href="/#sobre">Sobre</Link>
              </li>
              <li>
                <Link href="/portfolio">Portfólio completo</Link>
              </li>
              <li>
                <a href={SIMULATOR_URL}>Simular orçamento</a>
              </li>
            </ul>
          </div>

          <div className="pm-ds-footer-col">
            <h3>Soluções</h3>
            <ul>
              <li>
                <Link href="/landing-page">Landing Page (R$ 490 / R$ 790)</Link>
              </li>
              <li>
                <Link href="/filtro-whatsapp">
                  Filtro WhatsApp (R$ 690 / R$ 990)
                </Link>
              </li>
              <li>
                <Link href="/loja-online">Loja Online (R$ 950 / R$ 1.300)</Link>
              </li>
              <li>
                <Link href="/site-sistema">
                  Site ou Sistema Web (R$ 1.190)
                </Link>
              </li>
            </ul>
          </div>

          <div className="pm-ds-footer-col">
            <h3>Contato</h3>
            <ul>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="tabular">WhatsApp {WHATSAPP_DISPLAY}</span>
                  <SolarIcon name="arrow-right-up-linear" size={14} />
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Instagram @pagemaster26</span>
                  <SolarIcon name="arrow-right-up-linear" size={14} />
                </a>
              </li>
              <li>
                <a href="mailto:contato@pagemaster26.com.br">
                  <span>contato@pagemaster26.com.br</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pm-ds-footer-bottom">
          <p>
            © 2026 Page Master · Uberlândia (MG), Brasil. Domínio e hospedagem
            no CPF/CNPJ do cliente; código-fonte licenciado em contrato.
          </p>
          <span className="pm-ds-footer-sign">Digital que trabalha.</span>
        </div>
      </div>
    </footer>
  );
}
