'use client';

import Link from 'next/link';
import Image from 'next/image';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  BRAND_LOGOS,
  INSTAGRAM_URL,
  SIMULATOR_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../lib/siteData';

export default function SiteFooter({ mode = 'home' }) {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="pm-footer surface-obsidian">
      <div className="pm-container">
        <div className="pm-footer-top">
          <div>
            {mode === 'home' ? (
              <a
                href="#top"
                className="pm-brand"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#top');
                }}
                aria-label="PageMaster, voltar ao topo"
              >
                <Image
                  src={BRAND_LOGOS.horizontalDark}
                  alt="PageMaster"
                  width={175}
                  height={40}
                  className="pm-brand-logo-img"
                />
              </a>
            ) : (
              <Link href="/" className="pm-brand">
                <Image
                  src={BRAND_LOGOS.horizontalDark}
                  alt="PageMaster"
                  width={175}
                  height={40}
                  className="pm-brand-logo-img"
                />
              </Link>
            )}
            <p className="pm-footer-desc">
              Sistemas web, landing pages e lojas online em HTML ou Next.js, com
              hospedagem no Netlify ou Cloudflare no seu nome. Atendimento em
              Uberlândia (MG) e todo o Brasil.
            </p>
          </div>

          <div className="pm-footer-col">
            <h3>Navegação</h3>
            <ul>
              {mode === 'home' ? (
                <>
                  <li>
                    <a
                      href="#sistemas"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#sistemas');
                      }}
                    >
                      Sistemas web
                    </a>
                  </li>
                  <li>
                    <a
                      href="#como-funciona"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#como-funciona');
                      }}
                    >
                      Como funciona
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pacotes"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#pacotes');
                      }}
                    >
                      Pacotes e valores
                    </a>
                  </li>
                  <li>
                    <Link href="/portfolio">Todos os projetos</Link>
                  </li>
                  <li>
                    <a
                      href="#garantias"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#garantias');
                      }}
                    >
                      Garantias e regras
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#faq');
                      }}
                    >
                      Perguntas frequentes
                    </a>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href="/">Página inicial</Link>
                  </li>
                  <li>
                    <Link href="/#sistemas">Sistemas web</Link>
                  </li>
                  <li>
                    <Link href="/#pacotes">Pacotes e valores</Link>
                  </li>
                  <li>
                    <a href={SIMULATOR_URL}>Simulador de orçamento</a>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="pm-footer-col">
            <h3>Canais diretos</h3>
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
                <a href={SIMULATOR_URL}>
                  <span>Simulador de orçamento</span>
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
            </ul>
          </div>
        </div>

        <div className="pm-footer-bottom">
          <p>
            © 2026 PageMaster · Uberlândia (MG), Brasil. Domínio e hospedagem no
            CPF/CNPJ do cliente; código-fonte licenciado em contrato.
          </p>
          <button
            type="button"
            className="pm-back-top"
            onClick={() => scrollTo('#top')}
          >
            <span>Voltar ao topo</span>
            <SolarIcon name="arrow-up-linear" size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
