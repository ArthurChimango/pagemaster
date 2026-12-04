'use client';

import { useState } from 'react';

const packages = [
  {
    badge: 'Entrada enxuta · HTML puro · 5 dias',
    name: 'LP Essencial (HTML)',
    price: 'R$ 490',
    billing: 'pagamento único (50/50 ou integral) · sem mensalidade',
    description: 'Opção mais econômica em HTML puro: leve, rápida e direta ao ponto para quem quer colocar 1 oferta profissional no ar sem gastar muito.',
    featured: false,
    items: [
      'Landing page leve em HTML puro (até 4 seções de conversão)',
      'Visual profissional adaptado à sua marca (zero cara de amador)',
      'Botão WhatsApp com mensagem pré-pronta + carregamento rápido no 4G',
      'Você envia os textos base e fotos; eu organizo e publico',
      'Hospedagem gratuita no Netlify ou Cloudflare no seu nome',
      'Entrega em até 5 dias úteis + 30 dias de suporte para ajustes',
    ],
    ctaLabel: 'Quero a LP Essencial (HTML)',
    selectValue: 'LP Essencial (HTML) — R$ 490',
  },
  {
    badge: 'Mais escolhido · Next.js · 6 vagas/mês',
    name: 'LP Express 7 Dias (Next.js)',
    price: 'R$ 790',
    billing: 'pagamento único (50/50 ou integral) · chave na mão',
    description: 'Estrutura moderna em Next.js pronta para escalar e anunciar no Meta/Google Ads — com copy escrita por nós a partir de um áudio de 10 min.',
    featured: true,
    items: [
      'Briefing por áudio de 10 min no WhatsApp (nós escrevemos toda a copy)',
      'Código moderno em Next.js: mais fácil de evoluir, SEO técnico e alta performance',
      'Design sob medida focado em conversão + todas as seções necessárias',
      'Kit Rastreamento: Pixel Meta + Google Tag Manager + WhatsApp rastreado',
      '1º ano de domínio .com.br + hospedagem Netlify ou Cloudflare no seu nome',
      '30 dias de suporte e ajustes inclusos pós-publicação',
    ],
    ctaLabel: 'Quero a LP Express (Next.js)',
    selectValue: 'LP Express 7 Dias (Next.js) — R$ 790',
  },
  {
    badge: 'Loja Online · Painel Admin',
    name: 'Loja Catálogo / Online',
    price: 'R$ 950',
    billing: 'modelo base (WhatsApp) · ou R$ 1.300 com pagamento direto no site',
    description: 'Sua loja virtual completa com todos os seus produtos e painel administrativo — venda direto pelo WhatsApp sem comissão ou com pagamento online integrado.',
    featured: false,
    items: [
      'Todos os seus produtos organizados com fotos, preços e categorias',
      'Painel administrativo próprio para cadastrar, editar e pausar itens',
      'Modelo base (R$ 950): carrinho com pedido pronto direto no seu WhatsApp',
      'Opcional (+R$ 350 → R$ 1.300): checkout com pagamento direto no site (PIX/cartão)',
      'Hospedagem no Netlify ou Cloudflare + 1º ano de domínio .com.br no seu nome',
      'Sem mensalidade obrigatória + 30 dias de suporte pós-entrega',
    ],
    ctaLabel: 'Quero minha Loja Online',
    selectValue: 'Loja Catálogo (Painel Admin + WhatsApp) — R$ 950',
  },
  {
    badge: 'Site Completo ou Sistema · Next.js',
    name: 'Institucional ou Sistema Web',
    price: 'R$ 1.190',
    billing: 'pagamento único (50/50 ou integral) · sem comissão',
    description: 'Em Next.js para máxima flexibilidade: escolha entre Site Institucional (até 5 páginas) ou página com Cardápio Digital ou Agendamento 24h.',
    featured: false,
    items: [
      'Site Institucional (até 5 páginas) OU LP + Sistema Web em Next.js',
      'Sistemas: Cardápio Digital sem comissão ou Agendamento Online 24h',
      'Pixel Meta, Google Tag Manager e SEO local estruturado',
      '1º ano de domínio .com.br + hospedagem Netlify ou Cloudflare no seu nome',
      '30 dias de suporte e ajustes pós-publicação',
      'Entrega em até 10 dias úteis (contrato e NF opcionais)',
    ],
    ctaLabel: 'Quero Institucional ou Sistema',
    selectValue: 'Institucional ou Sistema Web — R$ 1.190',
  },
];

const steps = [
  {
    number: '01',
    title: 'Você manda um áudio de 10 minutos',
    description: 'Sem formulários gigantes. Você explica seu negócio pelo WhatsApp, escolhe se prefere HTML puro (enxuto) ou Next.js (completo) e eu cuido da estrutura e do design.',
  },
  {
    number: '02',
    title: 'Aprova o visual e escolhe como pagar',
    description: 'Você vê a prévia visual do seu projeto. Pode pagar 50% só após aprovar o layout + 50% na entrega, ou fazer o pagamento completo de uma vez se preferir.',
  },
  {
    number: '03',
    title: 'No ar no Netlify ou Cloudflare em 5 a 7 dias úteis',
    description: 'Publico no seu domínio .com.br hospedado no Netlify ou Cloudflare com Pixel/GTM e botão de WhatsApp testados. Domínio e hospedagem ficam no seu nome, com licença de uso exclusiva do projeto.',
  },
];

const guarantees = [
  {
    kicker: 'Pagamento flexível',
    title: '50/50 após prévia ou integral',
    description: 'Você escolhe: paga 50% só depois de aprovar o visual + 50% na entrega, ou faz o pagamento completo de uma vez. Sem surpresas.',
  },
  {
    kicker: 'Formalização opcional',
    title: 'Contrato e Nota Fiscal se quiser',
    description: 'Ofereço contrato de prestação de serviços (com prazo de 5 a 7 dias úteis) e emissão de Nota Fiscal de forma opcional, conforme a necessidade da sua empresa.',
  },
  {
    kicker: 'Domínio e hospedagem seus',
    title: 'Netlify ou Cloudflare no seu nome',
    description: 'Domínio .com.br registrado no seu CPF/CNPJ e hospedagem gratuita na sua conta do Netlify ou Cloudflare. A estrutura do código é propriedade intelectual da PageMaster, licenciada para uso do seu negócio em contrato.',
  },
  {
    kicker: 'Transparência no dia 31',
    title: 'Sem mensalidade obrigatória',
    description: '30 dias de suporte inclusos (e painel admin nas lojas). Depois disso, ajuste avulso fixo (R$ 149) ou manutenção opcional (R$ 199/mês).',
  },
];

const projects = [
  {
    title: 'Ecossistema IsaBlack',
    category: 'Site institucional',
    description: 'Arquitetura, mídia, conteúdo e ensino reunidos em uma experiência digital editorial.',
    image: '/assets/images/isablack.jpg',
    href: 'https://www.isablack.com.br/',
    featured: true,
  },
  {
    title: 'Dr. Marcio Irber',
    category: 'Landing page médica',
    description: 'Autoridade profissional, serviços e agendamento organizados em uma jornada simples.',
    image: '/assets/images/dr-marcio-irber.jpg',
    href: 'https://drmarcioirber.com.br/',
    featured: true,
  },
  {
    title: 'Carlos Alberto Arquitetura',
    category: 'Site institucional',
    description: 'Portfólio de arquitetura apresentado com foco visual e navegação objetiva.',
    image: '/assets/images/carlos-alberto.jpg',
    href: 'https://carlosalbertoarquitetura.com.br',
  },
  {
    title: 'CR Buffet',
    category: 'Institucional + cardápio',
    description: 'Apresentação do buffet integrada a um cardápio online fácil de consultar.',
    image: '/assets/images/cr-buffet.jpg',
    href: 'https://crbuffet.com.br',
  },
  {
    title: 'Ecap Jr',
    category: 'Landing page institucional',
    description: 'Página institucional para comunicar serviços, equipe e posicionamento da empresa júnior.',
    image: '/assets/images/ecap-jr.jpg',
    href: 'https://ecapjr.com.br',
  },
  {
    title: 'Casa Pronta Udi',
    category: 'Catálogo interativo',
    description: 'Catálogo digital sob medida para apresentar produtos e gerar pedidos com menos atrito.',
    image: '/assets/images/casa-pronta-udi.jpg',
    href: 'https://casaprontaudia.com.br/',
  },
  {
    title: 'Agenda Automática',
    category: 'Simulador · Agendamento',
    description: 'Fluxo de agendamento online disponível 24 horas para serviços e consultas.',
    image: '/assets/images/agenda-automatica.jpg',
    href: '/agendamento',
  },
  {
    title: 'Cardápio Digital',
    category: 'Simulador · Delivery direto',
    description: 'Cardápio interativo integrado ao WhatsApp, sem comissão por pedido.',
    image: '/assets/images/cardapio-digital.jpg',
    href: '/catalogo',
  },
];

const faqs = [
  {
    question: 'Qual a diferença entre o site em HTML puro (R$ 490) e em Next.js (R$ 790+)?',
    answer: 'O HTML puro é mais barato, leve e ideal para uma landing page direta de 1 oferta que não precisa de recursos complexos. Já o Next.js é uma tecnologia mais moderna e escalável: permite SEO técnico avançado, otimização automática de imagens/velocidade, múltiplas páginas e evolução futura para sistemas (cardápio, catálogo, agendamento) sem precisar refazer o site do zero.',
  },
  {
    question: 'Como funciona a Loja Catálogo (R$ 950) vs. Loja com Pagamento no Site (R$ 1.300)?',
    answer: 'Nos dois formatos você recebe sua loja completa com todos os seus produtos e um painel administrativo para gerenciar tudo sozinho (sem mensalidade obrigatória). No modelo base (R$ 950), o cliente monta o carrinho e finaliza enviando o pedido pronto direto para o seu WhatsApp. Se você quiser que o cliente pague direto no site (PIX ou cartão), eu faço toda a configuração do checkout online e o pacote completo sai por R$ 1.300.',
  },
  {
    question: 'E depois dos 30 dias de suporte? Fico na mão se precisar mudar algo?',
    answer: 'Não. Nas lojas e sistemas com painel administrativo, você gerencia seus produtos e conteúdos sozinho. Para alterações técnicas ou atualizações depois dos 30 dias, a regra é 100% transparente: R$ 149 por rodada avulsa de ajustes ou plano opcional de manutenção contínua por R$ 199/mês (sem fidelidade).',
  },
  {
    question: 'O domínio, a hospedagem e o código ficam no meu nome?',
    answer: 'O domínio .com.br (Registro.br) e a conta de hospedagem (Netlify ou Cloudflare) ficam 100% no seu nome/CPF/CNPJ. Já o código-fonte e a estrutura técnica desenvolvida são de propriedade intelectual da PageMaster, licenciados para uso exclusivo do seu negócio conforme contrato — modificações técnicas devem ser feitas pela PageMaster ou mediante autorização.',
  },
  {
    question: 'Você emite Nota Fiscal e faz contrato? Como funciona o pagamento?',
    answer: 'Sim! Tanto o contrato de prestação de serviços quanto a emissão de Nota Fiscal são opcionais — se você ou sua empresa precisarem, emitimos sem problema. No pagamento, você escolhe entre 50% após aprovar a prévia visual + 50% na entrega, ou pagamento integral de uma vez.',
  },
  {
    question: 'Quem escreve os textos da página? Eu não tenho tempo para isso.',
    answer: 'Na LP Express (R$ 790) e no pacote Completo (R$ 1.190), eu escrevo tudo a partir de um áudio de 10 minutos que você manda no WhatsApp. Já na LP Essencial em HTML (R$ 490), você envia os textos base e fotos e eu organizo na página.',
  },
  {
    question: 'Por que investir em uma landing page se já uso Linktree ou posso tentar no Wix?',
    answer: 'Se você anuncia no Meta ou Google Ads, cada segundo de carregamento no 4G custa cliques perdidos. Páginas em HTML limpo ou Next.js hospedadas no Netlify ou Cloudflare carregam muito mais rápido, passam autoridade imediata, filtram curiosos e vêm com Pixel Meta + Google Tag Manager configurados para o algoritmo otimizar suas campanhas.',
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    nome: '',
    servico: 'LP Express 7 Dias (Next.js) — R$ 790',
    anuncia: 'Já rodo anúncios (Meta/Google Ads)',
    mensagem: '',
  });

  const handleSelectPackage = (pkgValue) => {
    setFormData((prev) => ({ ...prev, servico: pkgValue }));
    const el = document.getElementById('contato');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = [
      `Olá, PageMaster! Meu nome é *${formData.nome}*.`,
      '',
      `*Pacote de interesse:* ${formData.servico}`,
      `*Momento atual:* ${formData.anuncia}`,
      `*Sobre o negócio:* ${formData.mensagem}`,
      '',
      'Quero verificar disponibilidade de vaga para começar.',
    ].join('\n');

    window.open(`https://wa.me/553499778403?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="PageMaster — início">
          <span>P</span>M.
        </a>
        <nav aria-label="Navegação principal">
          <a href="#como-funciona">Como funciona</a>
          <a href="#pacotes">Preços</a>
          <a href="#portfolio">Portfólio</a>
          <a href="#faq">Dúvidas</a>
          <a className="nav-cta" href="#contato">Reservar vaga</a>
        </nav>
      </header>

      <section
        className="legacy-hero relative pt-32 md:pt-40 px-6 flex flex-col items-center overflow-visible bg-brand-primary rounded-b-[3rem] shadow-2xl"
        id="top"
      >
        <div className="absolute inset-0 z-0 bg-grid-pattern opacity-40 rounded-b-[3rem]" />
        <div className="absolute top-1/4 left-10 w-4 h-4 rounded-full border-2 border-white/40 hidden md:block z-0" />
        <div className="absolute top-20 right-32 w-3 h-3 rounded-full bg-white hidden md:block z-0" />
        <div className="absolute bottom-1/3 right-[15%] w-3 h-3 rounded-full border-2 border-[#60A5FA]/80 hidden lg:block z-0" />

        <div className="relative z-10 text-center w-full max-w-[1200px] mx-auto">
          <img
            src="/assets/logo.png"
            alt="PageMaster"
            className="h-11 md:h-14 mx-auto mb-6 object-contain brightness-0 invert drop-shadow-md"
          />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-blue-50 text-xs font-mono font-bold uppercase tracking-widest mb-6">
            <span>A partir de R$ 490</span>
            <span>·</span>
            <span>Entrega em 5 a 7 dias</span>
            <span>·</span>
            <span>Sem mensalidade</span>
          </div>

          <h1 className="text-[10vw] md:text-[5.5vw] font-extrabold leading-[0.95] text-white mb-6 tracking-tight font-outfit">
            PÁGINAS RÁPIDAS QUE<br />
            <span className="text-blue-200">TRANSFORMAM CLIQUES</span><br />
            EM CONVERSAS.
          </h1>

          <p className="text-base md:text-xl text-blue-50 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md mb-10">
            Landing pages, sites e lojas online em HTML ou Next.js hospedados no Netlify ou Cloudflare, a partir de R$ 490 — sem mensalidade obrigatória, com domínio e hospedagem no seu nome. Pagamento 50/50 ou integral, com contrato e Nota Fiscal opcionais.
          </p>

          <div className="flex flex-col items-center gap-5 relative z-30 mb-14">
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#pacotes"
                className="group relative inline-flex items-center gap-4 px-8 py-4 bg-brand-secondary text-white rounded-full overflow-hidden shadow-[0_0_40px_rgba(15,23,42,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.5)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex flex-col text-left relative z-10">
                  <span className="legacy-hero-kicker text-[10px] font-mono font-bold uppercase tracking-widest leading-none mb-1">6 vagas por mês</span>
                  <span className="text-base md:text-lg font-extrabold uppercase tracking-wider leading-none">Ver pacotes e preços</span>
                </div>
                <span className="text-xl transform group-hover:translate-x-2 transition-transform relative z-10" aria-hidden="true">→</span>
              </a>

              <a
                href="/monte-seu-site/index.html"
                className="inline-flex items-center gap-2 px-7 py-4 bg-white text-brand-secondary rounded-full text-sm font-extrabold uppercase tracking-wider shadow-lg hover:-translate-y-1 transition-all duration-200"
                style={{ color: '#0F172A' }}
              >
                Simular orçamento ↗
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="/laboratorio"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white rounded-full text-xs font-bold uppercase tracking-widest transition-all"
              >
                Laboratório visual
              </a>
              <a
                href="/catalogo"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white rounded-full text-xs font-bold uppercase tracking-widest transition-all"
              >
                Simulador cardápio
              </a>
              <a
                href="/agendamento"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white rounded-full text-xs font-bold uppercase tracking-widest transition-all"
              >
                Simulador agendamento
              </a>
            </div>
          </div>
        </div>

        <div className="relative w-full max-w-5xl mx-auto z-20 -mb-24 md:-mb-40 lg:-mb-52 px-4 flex justify-center drop-shadow-2xl">
          <img src="/assets/fundo.png" alt="Prévia de projetos PageMaster em celulares" className="w-full h-auto object-contain" />
        </div>
      </section>

      <section className="section services-section" id="como-funciona">
        <div className="section-heading">
          <p className="eyebrow">Zero esforço técnico</p>
          <h2>Do seu áudio no WhatsApp até a página no ar em 7 dias úteis.</h2>
        </div>
        <div className="services-list">
          {steps.map((step) => (
            <article className="service-row" key={step.number}>
              <span className="service-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="guarantee-grid">
          {guarantees.map((item) => (
            <div className="guarantee-card" key={item.title}>
              <span className="guarantee-kicker">{item.kicker}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section pricing-section" id="pacotes">
        <div className="section-heading">
          <p className="eyebrow">Preço transparente · sem surpresa</p>
          <h2>Pacotes fechados, sem micro-adicionais escondidos.</h2>
          <p className="pricing-lead">
            Esqueça cobranças separadas por texto, botão ou pixel. Todo projeto já sai completo, rápido no celular e com domínio e hospedagem no seu nome.
          </p>
        </div>

        <div className="pricing-grid">
          {packages.map((pkg) => (
            <article className={`pricing-card${pkg.featured ? ' pricing-card-featured' : ''}`} key={pkg.name}>
              <span className="pricing-badge">{pkg.badge}</span>
              <h3>{pkg.name}</h3>
              <div className="pricing-price">{pkg.price}</div>
              <p className="pricing-billing">{pkg.billing}</p>
              <p className="pricing-desc">{pkg.description}</p>
              <ul className="pricing-list">
                {pkg.items.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`pricing-cta${pkg.featured ? ' pricing-cta-featured' : ''}`}
                onClick={() => handleSelectPackage(pkg.selectValue)}
              >
                {pkg.ctaLabel} →
              </button>
            </article>
          ))}
        </div>

        <div className="pricing-footnote">
          <div>
            <strong>Transparência após os 30 dias inclusos:</strong> sem mensalidade obrigatória. Quando precisar de ajustes técnicos, você contrata rodada avulsa fixa (<strong>R$ 149</strong>) ou manutenção contínua opcional (<strong>R$ 199/mês</strong>, sem fidelidade). A estrutura do código permanece sob propriedade intelectual da PageMaster, licenciada para seu negócio em contrato.
          </div>
          <a href="/monte-seu-site/index.html" className="pricing-footnote-link">
            Personalizar no Monte seu Site ↗
          </a>
        </div>
      </section>

      <section className="section portfolio-section" id="portfolio">
        <div className="section-heading portfolio-heading">
          <div>
            <p className="eyebrow">Projetos reais em produção</p>
            <h2>Abra cada link no celular e teste a velocidade.</h2>
          </div>
          <p>6 clientes reais no ar + 2 simuladores interativos prontos para testar agora.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <a
              className={`project-card${project.featured ? ' project-card-featured' : ''}`}
              href={project.href}
              key={project.title}
              target={project.href.startsWith('http') ? '_blank' : undefined}
              rel={project.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={`Abrir projeto ${project.title}`}
            >
              <img src={project.image} alt="" loading="lazy" />
              <div className="project-overlay" />
              <div className="project-content">
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <span>{project.description}</span>
                <strong>Ver projeto ↗</strong>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="section-heading">
          <p className="eyebrow">Dúvidas diretas</p>
          <h2>Tudo claro antes de você gastar 1 real.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span>{item.question}</span>
                <span className="faq-plus" aria-hidden="true">+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contato">
        <div className="contact-copy">
          <p className="eyebrow">Atendimento direto com o fundador · máx. 6 vagas/mês</p>
          <h2>Conte o que você vende. Eu respondo em até 2h úteis.</h2>
          <p>
            Sem reunião demorada nem enrolação. Preencha o básico abaixo para abrir a conversa no WhatsApp com seu pacote selecionado e combinarmos o áudio de 10 minutos.
          </p>
          <a href="https://wa.me/553499778403" target="_blank" rel="noopener noreferrer">
            WhatsApp direto: (34) 9977-8403 ↗
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="nome">Seu nome</label>
          <input
            id="nome"
            type="text"
            value={formData.nome}
            onChange={(event) => setFormData({ ...formData, nome: event.target.value })}
            placeholder="Como você se chama?"
            autoComplete="name"
            required
          />

          <label htmlFor="servico">Pacote de interesse</label>
          <select
            id="servico"
            value={formData.servico}
            onChange={(event) => setFormData({ ...formData, servico: event.target.value })}
            required
          >
            <option>LP Essencial (HTML) — R$ 490</option>
            <option>LP Express 7 Dias (Next.js) — R$ 790</option>
            <option>Loja Catálogo (Painel Admin + WhatsApp) — R$ 950</option>
            <option>Loja Online (Pagamento Direto no Site) — R$ 1.300</option>
            <option>Institucional ou Sistema Web — R$ 1.190</option>
            <option>Projeto Personalizado — Sob análise</option>
          </select>

          <label htmlFor="anuncia">Como você capta clientes hoje?</label>
          <select
            id="anuncia"
            value={formData.anuncia}
            onChange={(event) => setFormData({ ...formData, anuncia: event.target.value })}
            required
          >
            <option>Já rodo anúncios (Meta/Google Ads)</option>
            <option>Vou começar a anunciar agora</option>
            <option>Capto pelo Instagram / WhatsApp orgânico</option>
            <option>Indicação / Google local</option>
          </select>

          <label htmlFor="mensagem">Sobre o seu negócio</label>
          <textarea
            id="mensagem"
            rows="4"
            value={formData.mensagem}
            onChange={(event) => setFormData({ ...formData, mensagem: event.target.value })}
            placeholder="Qual o seu ramo e objetivo com a página?"
            required
          />

          <button type="submit">Verificar vaga no WhatsApp ↗</button>
        </form>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top"><span>P</span>M.</a>
        <p>PageMaster · Landing pages e sistemas web em Uberlândia (MG) e todo o Brasil.</p>
        <p>© 2026</p>
      </footer>
    </main>
  );
}
