'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import BrandLogo from './BrandLogo';
import SolarIcon from './SolarIcon';
import { useSmoothScroll } from './SmoothScrollProvider';
import { SIMULATOR_URL, WHATSAPP_URL } from '../lib/siteData';

const HOME_NAV = [
  { href: '#solucoes', label: 'Soluções' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

export default function SiteHeader({ mode = 'home', onOpenWhatsApp }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuToggleRef = useRef(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setIsScrolled((window.scrollY || 0) > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        setMenuOpen(false);
        scrollTo(href);
        return;
      }
    }
    setMenuOpen(false);
  };

  return (
    <>
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo principal
      </a>

      <header className={`pm-ds-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="pm-container pm-ds-header-inner">
          <Link
            href="/"
            className="pm-ds-brand-link"
            aria-label="Page Master — Ir para o início"
          >
            <BrandLogo variant="horizontal" tone="positive" size="md" />
          </Link>

          <nav className="pm-ds-nav" aria-label="Navegação principal">
            {mode === 'home' ? (
              HOME_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="pm-ds-nav-link"
                  onClick={(e) => handleAnchorClick(e, item.href)}
                >
                  {item.label}
                </a>
              ))
            ) : (
              <>
                <Link href="/" className="pm-ds-nav-link">
                  Início
                </Link>
                <Link href="/#solucoes" className="pm-ds-nav-link">
                  Soluções
                </Link>
                <Link href="/portfolio" className="pm-ds-nav-link">
                  Projetos
                </Link>
                <a href={SIMULATOR_URL} className="pm-ds-nav-link">
                  Simulador
                </a>
              </>
            )}
          </nav>

          <div className="pm-ds-header-actions">
            {onOpenWhatsApp ? (
              <button
                type="button"
                className="pm-ds-btn pm-ds-btn-primary pm-ds-btn-sm"
                onClick={onOpenWhatsApp}
              >
                <span>Solicitar proposta</span>
                <SolarIcon name="arrow-right-linear" size={16} />
              </button>
            ) : (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-ds-btn pm-ds-btn-primary pm-ds-btn-sm"
              >
                <span>Solicitar proposta</span>
                <SolarIcon name="arrow-right-linear" size={16} />
              </a>
            )}
          </div>

          <div className="pm-ds-mobile-actions">
            {onOpenWhatsApp ? (
              <button
                type="button"
                className="pm-ds-btn pm-ds-btn-primary pm-ds-btn-xs"
                onClick={onOpenWhatsApp}
              >
                <span>Proposta</span>
                <SolarIcon name="arrow-right-linear" size={14} />
              </button>
            ) : (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-ds-btn pm-ds-btn-primary pm-ds-btn-xs"
              >
                <span>Proposta</span>
                <SolarIcon name="arrow-right-linear" size={14} />
              </a>
            )}
            <button
              ref={menuToggleRef}
              type="button"
              className="pm-ds-menu-toggle"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              aria-controls="pm-mobile-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <SolarIcon
                name={menuOpen ? 'close-circle-linear' : 'hamburger-menu-linear'}
                size={22}
              />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="pm-mobile-drawer"
          className="pm-ds-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <nav className="pm-ds-mobile-nav">
            {HOME_NAV.map((item) => (
              <Link
                key={item.href}
                href={mode === 'home' ? item.href : `/${item.href}`}
                onClick={(e) => {
                  if (mode === 'home') handleAnchorClick(e, item.href);
                  else setMenuOpen(false);
                }}
              >
                <span>{item.label}</span>
                <SolarIcon name="arrow-right-linear" size={18} />
              </Link>
            ))}
            <Link href="/portfolio" onClick={() => setMenuOpen(false)}>
              <span>Todos os projetos</span>
              <SolarIcon name="arrow-right-linear" size={18} />
            </Link>
            <a href={SIMULATOR_URL} onClick={() => setMenuOpen(false)}>
              <span>Simular orçamento</span>
              <SolarIcon name="arrow-right-linear" size={18} />
            </a>
          </nav>

          <div className="pm-ds-mobile-drawer-cta">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-ds-btn pm-ds-btn-primary"
              style={{ width: '100%' }}
              onClick={() => setMenuOpen(false)}
            >
              <span>Solicitar proposta</span>
              <SolarIcon name="arrow-right-linear" size={17} />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
