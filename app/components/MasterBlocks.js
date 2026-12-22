'use client';

import MasterFrame from './MasterFrame';

export default function MasterBlocks() {
  return (
    <MasterFrame tone="blue" size="lg" className="pm-hero-blocks-frame">
      <div
        className="pm-master-blocks"
        role="img"
        aria-label="Composição modular Master Blocks da Page Master"
      >
        {/* Top-left mist block + geometric P-inspired structural step */}
        <div className="pm-mb-col-left">
          <div className="pm-mb-block pm-mb-mist pm-mb-h-sm">
            <span className="pm-mb-code">01</span>
            <span className="pm-mb-caption">Estrutura</span>
          </div>
          <div className="pm-mb-block pm-mb-blue pm-mb-h-md">
            <span className="pm-mb-code">02</span>
            <span className="pm-mb-caption">Conversão</span>
          </div>
        </div>

        {/* Center-right deep blue + primary blue + pure white modular stack */}
        <div className="pm-mb-col-right">
          <div className="pm-mb-row-top">
            <div className="pm-mb-block pm-mb-dark pm-mb-sq">
              <span className="pm-mb-code">PM</span>
            </div>
            <div className="pm-mb-block pm-mb-white pm-mb-wide">
              <span className="pm-mb-label">SISTEMA MODULAR</span>
              <strong className="pm-mb-metric">5 a 10 dias úteis</strong>
            </div>
          </div>

          <div className="pm-mb-block pm-mb-blue-tall">
            <span className="pm-mb-label-light">ARQUITETURA DIGITAL</span>
            <strong className="pm-mb-statement">Digital que trabalha.</strong>
            <div className="pm-mb-mini-grid" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="pm-mb-row-bottom">
            <div className="pm-mb-block pm-mb-mist pm-mb-flat">
              <span>Sem mensalidade</span>
            </div>
            <div className="pm-mb-block pm-mb-white pm-mb-flat">
              <span>Domínio no seu nome</span>
            </div>
          </div>
        </div>
      </div>
    </MasterFrame>
  );
}
