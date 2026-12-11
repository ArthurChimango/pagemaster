'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import {
  BRAND_LOGOS,
  SIMULATOR_URL,
  WHATSAPP_URL,
} from '../lib/siteData';

const HOME_NAV = [
  { href: '#sistemas', label: 'Sistemas' },
  { href: '#como-funciona', label: 'Processo' },
  { href: '#pacotes', label: 'Pacotes' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#contato', label: 'Contato' },
];

export default function SiteHeader({ mode = 'home', onOpenWhatsApp }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const progressRef = useRef(null);
  const menuToggleRef = useRef(null);
  const { scrollTo, prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const updateScrollChrome = () => {
      const scrollY = window.scrollY || 0;
      setIsScrolled(scrollY > 24);

      if (progressRef.current && !prefersReducedMotion) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio =
          docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    updateScrollChrome();
    window.addEventListener('scroll', updateScrollChrome, { passive: true });
    window.addEventListener('resize', updateScrollChrome, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScrollChrome);
      window.removeEventListener('resize', updateScrollChrome);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleAnchorClick = (event, href) => {
    if (href.startsWith('#')) {
      event.preventDefault();
      setMenuOpen(false);
      scrollTo(href);
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <>
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo principal
      </a>

      <header
        className={`pm-header surface-obsidian${isScrolled ? ' is-scrolled' : ''}`}
      >
        <div className="pm-container pm-header-inner">
          {mode === 'home' ? (
            <a
              className="pm-brand"
              href="#top"
              onClick={(e) => handleAnchorClick(e, '#top')}
              aria-label="PageMaster, voltar ao início"
            >
              <Image
                src={BRAND_LOGOS.horizontalDark}
                alt="PageMaster"
                width={166}
                height={38}
                priority
                className="pm-brand-logo-img"
              />
            </a>
          ) : (
            <Link
              className="pm-brand"
              href="/"
              aria-label="PageMaster, voltar à página inicial"
            >
              <Image
                src={BRAND_LOGOS.horizontalDark}
                alt="PageMaster"
                width={166}
                height={38}
                priority
                className="pm-brand-logo-img"
              />
            </Link>
          )}

          <nav className="pm-nav-desktop" aria-label="Navegação principal">
            {mode === 'home' ? (
              HOME_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="pm-nav-link"
                  onClick={(e) => handleAnchorClick(e, item.href)}
                >
                  {item.label}
                </a>
              ))
            ) : (
              <>
                <Link href="/" className="pm-nav-link">
                  Voltar ao início
                </Link>
                <a
                  href="#galeria"
                  className="pm-nav-link"
                  onClick={(e) => handleAnchorClick(e, '#galeria')}
                >
                  Galeria
                </a>
                <a
                  href="#contato"
                  className="pm-nav-link"
                  onClick={(e) => handleAnchorClick(e, '#contato')}
                >
                  Solicitar orçamento
                </a>
              </>
            )}
          </nav>

          <div className="pm-header-actions">
            <a className="pm-btn-nav-cobalt" href={SIMULATOR_URL}>
              <SolarIcon name="calculator-minimalistic-linear" size={16} />
              <span>Simular orçamento</span>
            </a>
            {onOpenWhatsApp ? (
              <button
                type="button"
                className="pm-btn-nav-wa"
                onClick={onOpenWhatsApp}
              >
                <SolarIcon name="chat-round-dots-linear" size={16} />
                <span>WhatsApp</span>
              </button>
            ) : (
              <a
                className="pm-btn-nav-wa"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SolarIcon name="chat-round-dots-linear" size={16} />
                <span>WhatsApp</span>
              </a>
            )}
          </div>

          <div className="pm-mobile-controls">
            {onOpenWhatsApp ? (
              <button
                type="button"
                className="pm-mobile-wa-pill"
                onClick={onOpenWhatsApp}
                aria-label="Falar com a PageMaster no WhatsApp"
              >
                <SolarIcon name="chat-round-dots-linear" size={16} />
                <span>WhatsApp</span>
              </button>
            ) : (
              <a
                className="pm-mobile-wa-pill"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar com a PageMaster no WhatsApp"
              >
                <SolarIcon name="chat-round-dots-linear" size={16} />
                <span>WhatsApp</span>
              </a>
            )}
            <button
              ref={menuToggleRef}
              type="button"
              className="pm-menu-toggle"
              aria-label={
                menuOpen
                  ? 'Fechar menu de navegação'
                  : 'Abrir menu de navegação'
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <SolarIcon
                name={menuOpen ? 'close-circle-linear' : 'hamburger-menu-linear'}
                size={22}
              />
            </button>
          </div>
        </div>

        <div
          ref={progressRef}
          className="pm-scroll-progress"
          aria-hidden="true"
        />
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="pm-mobile-drawer surface-obsidian"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <nav className="pm-mobile-nav-list" aria-label="Navegação móvel">
            {mode === 'home' ? (
              <>
                {HOME_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                  >
                    <span>{item.label}</span>
                    <SolarIcon name="arrow-right-up-linear" size={20} />
                  </a>
                ))}
                <a
                  href="#garantias"
                  onClick={(e) => handleAnchorClick(e, '#garantias')}
                >
                  <span>Garantias</span>
                  <SolarIcon name="arrow-right-up-linear" size={20} />
                </a>
                <a
                  href="#faq"
                  onClick={(e) => handleAnchorClick(e, '#faq')}
                >
                  <span>Dúvidas</span>
                  <SolarIcon name="arrow-right-up-linear" size={20} />
                </a>
                <Link href="/portfolio" onClick={() => setMenuOpen(false)}>
                  <span>Todos os projetos</span>
                  <SolarIcon name="arrow-right-up-linear" size={20} />
                </Link>
              </>
            ) : (
              <>
                <Link href="/" onClick={() => setMenuOpen(false)}>
                  <span>Voltar ao início</span>
                  <SolarIcon name="arrow-left-linear" size={20} />
                </Link>
                <a
                  href="#galeria"
                  onClick={(e) => handleAnchorClick(e, '#galeria')}
                >
                  <span>Galeria de clientes</span>
                  <SolarIcon name="arrow-right-up-linear" size={20} />
                </a>
                <a
                  href="#contato"
                  onClick={(e) => handleAnchorClick(e, '#contato')}
                >
                  <span>Solicitar orçamento</span>
                  <SolarIcon name="arrow-right-up-linear" size={20} />
                </a>
              </>
            )}
          </nav>

          <div className="pm-mobile-drawer-actions">
            <a
              href={SIMULATOR_URL}
              className="pm-btn pm-btn-cobalt"
              onClick={() => setMenuOpen(false)}
            >
              <SolarIcon name="calculator-minimalistic-linear" size={18} />
              <span>Simular orçamento online</span>
            </a>
            {onOpenWhatsApp ? (
              <button
                type="button"
                className="pm-btn pm-btn-wa-dark"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenWhatsApp();
                }}
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>Chamar no WhatsApp</span>
              </button>
            ) : (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-btn pm-btn-wa-dark"
                onClick={() => setMenuOpen(false)}
              >
                <SolarIcon name="chat-round-dots-linear" size={18} />
                <span>Chamar no WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
