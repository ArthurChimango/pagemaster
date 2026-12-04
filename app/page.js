'use client';

import { useState } from 'react';

const WHATSAPP_URL = 'https://wa.me/553499778403?text=' + encodeURIComponent('Olá, PageMaster! Vim pelo site e quero conversar sobre um projeto.');

const packages = [
  {
    badge: 'HTML puro · até 5 dias úteis',
    name: 'LP Essencial (HTML)',
    price: 'R$ 490',
    billing: 'Pagamento único (50/50 ou integral). Sem mensalidade.',
    description: 'A opção mais acessível para colocar uma oferta direta no ar com carregamento leve no celular.',
    featured: false,
    items: [
      'Landing page em HTML puro com até 4 seções',
      'Visual adaptado às cores e identidade da sua marca',
      'Botão de WhatsApp com mensagem pronta para o cliente enviar',
      'Você manda os textos base e fotos; eu organizo e publico',
      'Hospedagem gratuita no Netlify ou Cloudflare no seu nome',
      'Entrega em até 5 dias úteis e 30 dias de suporte para ajustes',
    ],
    ctaLabel: 'Escolher LP Essencial',
    selectValue: 'LP Essencial (HTML) - R$ 490',
  },
  {
    badge: 'Mais escolhido · Next.js · 6 vagas/mês',
    name: 'LP Express 7 Dias (Next.js)',
    price: 'R$ 790',
    billing: 'Pagamento único (50/50 ou integral). Sem mensalidade.',
    description: 'Feita em Next.js para quem anuncia no Google ou Meta Ads e prefere mandar um áudio em vez de escrever os textos.',
    featured: true,
    items: [
      'Você manda um áudio de 10 minutos no WhatsApp e eu escrevo os textos',
      'Estrutura em Next.js, preparada para SEO e futuras expansões',
      'Design sob medida com as seções necessárias para sua oferta',
      'Pixel Meta, Google Tag Manager e rastreamento de cliques no WhatsApp',
      '1º ano de domínio .com.br e hospedagem no Netlify ou Cloudflare no seu nome',
      'Entrega em até 7 dias úteis e 30 dias de suporte após publicar',
    ],
    ctaLabel: 'Escolher LP Express',
    selectValue: 'LP Express 7 Dias (Next.js) - R$ 790',
  },
  {
    badge: 'Loja Online · Painel Admin',
    name: 'Loja Catálogo / Online',
    price: 'R$ 950',
    billing: 'Modelo base (WhatsApp). Com pagamento direto no site: R$ 1.300.',
    description: 'Loja com todos os seus produtos e painel administrativo próprio. Venda pelo WhatsApp sem comissão ou com pagamento online.',
    featured: false,
    items: [
      'Todos os seus produtos organizados com fotos, preços e categorias',
      'Painel administrativo para você cadastrar, editar e pausar itens',
      'Modelo base (R$ 950): carrinho envia o pedido pronto no seu WhatsApp',
      'Upgrade opcional (R$ 1.300 total): checkout com pagamento direto no site (PIX e cartão)',
      '1º ano de domínio .com.br e hospedagem no Netlify ou Cloudflare no seu nome',
      'Sem mensalidade obrigatória e 30 dias de suporte pós-entrega',
    ],
    ctaLabel: 'Escolher Loja Online',
    selectValue: 'Loja Catálogo (Painel Admin + WhatsApp) - R$ 950',
  },
  {
    badge: 'Site Completo ou Sistema · Next.js',
    name: 'Institucional ou Sistema Web',
    price: 'R$ 1.190',
    billing: 'Pagamento único (50/50 ou integral). Sem comissão.',
    description: 'Site institucional com até 5 páginas ou página com cardápio digital ou agendamento online em Next.js.',
    featured: false,
    items: [
      'Site institucional (até 5 páginas) ou LP com sistema web',
      'Opções de sistema: cardápio digital ou agendamento online 24h',
      'Pixel Meta, Google Tag Manager e SEO local configurados',
      '1º ano de domínio .com.br e hospedagem no Netlify ou Cloudflare no seu nome',
      'Entrega em até 10 dias úteis (contrato e Nota Fiscal opcionais)',
      '30 dias de suporte e ajustes após a publicação',
    ],
    ctaLabel: 'Escolher Institucional ou Sistema',
    selectValue: 'Institucional ou Sistema Web - R$ 1.190',
  },
];

const steps = [
  {
    number: '01',
    title: 'Você conta o que vende em um áudio de 10 minutos',
    description: 'Sem formulários longos. Você explica seu negócio no WhatsApp, escolhe o pacote e eu cuido da estrutura e do visual.',
  },
  {
    number: '02',
    title: 'Você aprova a prévia e escolhe como pagar',
    description: 'Eu monto a prévia do projeto para você revisar. Você escolhe pagar 50% após aprovar o visual e 50% na entrega, ou fazer o pagamento integral.',
  },
  {
    number: '03',
    title: 'Site publicado no Netlify ou Cloudflare em 5 a 7 dias úteis',
    description: 'Eu configuro o domínio .com.br, a hospedagem na sua conta e os testes no celular. Seu site entra no ar pronto para receber contatos.',
  },
];

const guarantees = [
  {
    kicker: 'Pagamento flexível',
    title: '50/50 após prévia ou integral',
    description: 'Você decide: paga metade só depois de aprovar o visual e o restante na entrega, ou quita de uma vez.',
  },
  {
    kicker: 'Formalização opcional',
    title: 'Contrato e Nota Fiscal se precisar',
    description: 'Faço contrato de prestação de serviços e emito Nota Fiscal sempre que você ou sua empresa precisarem.',
  },
  {
    kicker: 'Domínio e hospedagem seus',
    title: 'Netlify ou Cloudflare no seu nome',
    description: 'O domínio .com.br fica no seu CPF/CNPJ e a hospedagem na sua conta. A estrutura do código é propriedade intelectual da PageMaster, licenciada para uso do seu negócio em contrato.',
  },
  {
    kicker: 'Sem mensalidade obrigatória',
    title: 'Regras claras após 30 dias',
    description: 'Você tem 30 dias de suporte inclusos (e painel admin nas lojas). Depois disso, ajustes avulsos custam R$ 149 ou R$ 199/mês no plano opcional.',
  },
];

const projects = [
  {
    title: 'Instituto Ferreira Filippo',
    category: 'Landing page',
    description: 'Landing page de alto padrão com páginas complementares para psicoterapia, constelação e mentorias.',
    image: '/assets/images/instituto-ferreira-filippo.webp',
    href: 'https://institutoferreirafilippo.com.br/',
    featured: true,
  },
  {
    title: 'Ecossistema IsaBlack',
    category: 'Site institucional',
    description: 'Arquitetura, mídia, conteúdo e ensino reunidos em um único endereço.',
    image: '/assets/images/isablack.jpg',
    href: 'https://www.isablack.com.br/',
    featured: true,
  },
  {
    title: 'Dr. Marcio Irber',
    category: 'Landing page',
    description: 'Apresentação médica, serviços e agendamento direto pelo celular.',
    image: '/assets/images/dr-marcio-irber.jpg',
    href: 'https://drmarcioirber.com.br/',
  },
  {
    title: 'Carlos Alberto Arquitetura',
    category: 'Site institucional',
    description: 'Portfólio de arquitetura com foco nas fotos dos projetos e contato rápido.',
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
    description: 'Página institucional para apresentar serviços e equipe da empresa júnior.',
    image: '/assets/images/ecap-jr.jpg',
    href: 'https://ecapjr.com.br',
  },
  {
    title: 'Casa Pronta Udi',
    category: 'Catálogo interativo',
    description: 'Catálogo digital de móveis planejados feito para gerar pedidos de orçamento.',
    image: '/assets/images/casa-pronta-udi.jpg',
    href: 'https://casaprontaudia.com.br/',
  },
];

const faqs = [
  {
    question: 'Qual a diferença entre HTML puro (R$ 490) e Next.js (R$ 790+)?',
    answer: 'O HTML puro custa menos e resolve bem uma landing page simples de uma única oferta. O Next.js é uma base moderna que facilita SEO técnico, otimização de carregamento e crescimento futuro para várias páginas, loja ou sistemas sem precisar refazer o projeto.',
  },
  {
    question: 'Como funciona a Loja Catálogo (R$ 950) e a Loja com Pagamento no Site (R$ 1.300)?',
    answer: 'Nos dois modelos você recebe a loja com todos os seus produtos e um painel administrativo para cadastrar e editar itens sozinho. No modelo base (R$ 950), o carrinho envia o pedido pronto no seu WhatsApp. Se você quiser receber PIX e cartão direto no site, eu configuro o checkout online e tudo sai por R$ 1.300.',
  },
  {
    question: 'E depois dos 30 dias de suporte? Como faço alterações?',
    answer: 'Nas lojas e sistemas com painel administrativo, você atualiza produtos e preços sozinho. Quando precisar de mudanças técnicas na página após os 30 dias, você pode contratar uma rodada avulsa por R$ 149 ou optar pelo plano de manutenção mensal de R$ 199 (sem fidelidade).',
  },
  {
    question: 'O domínio, a hospedagem e o código ficam no meu nome?',
    answer: 'O domínio .com.br (Registro.br) e a hospedagem (Netlify ou Cloudflare) ficam no seu nome e CPF/CNPJ. O código-fonte e a estrutura técnica pertencem legalmente à PageMaster e são licenciados para uso exclusivo da sua empresa conforme contrato. Alterações no código devem ser feitas pela PageMaster ou com autorização prévia.',
  },
  {
    question: 'Você emite Nota Fiscal e faz contrato? Como funciona o pagamento?',
    answer: 'Sim. Contrato de prestação de serviços e Nota Fiscal são opcionais e emitidos sempre que você precisar. No pagamento, você escolhe entre 50% após aprovar a prévia visual e 50% na entrega, ou pagamento integral.',
  },
  {
    question: 'Quem escreve os textos da página?',
    answer: 'Na LP Express (R$ 790) e no pacote Institucional ou Sistema (R$ 1.190), eu escrevo os textos a partir de um áudio de 10 minutos que você envia no WhatsApp. Na LP Essencial em HTML (R$ 490), você envia os textos base e fotos e eu monto a página.',
  },
  {
    question: 'Por que fazer uma landing page se eu já uso Linktree ou Wix?',
    answer: 'Quem anuncia no Google ou Meta Ads perde cliques quando a página demora para abrir no 4G. Uma página em HTML limpo ou Next.js hospedada no Netlify ou Cloudflare abre rápido, passa mais confiança e já sai com Pixel Meta e Google Tag Manager configurados para medir seus contatos.',
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    nome: '',
    servico: 'LP Express 7 Dias (Next.js) - R$ 790',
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
        <div className="site-header-inner">
          <a className="brand" href="#top" aria-label="PageMaster, início">
            <span>P</span>M.
          </a>
          <nav aria-label="Navegação principal">
            <a href="#como-funciona">Como funciona</a>
            <a href="#pacotes">Pacotes</a>
            <a href="#portfolio">Portfólio</a>
            <a href="#faq">Dúvidas</a>
            <div className="nav-actions">
              <a className="nav-cta-outline" href="/monte-seu-site/index.html">Simular orçamento</a>
              <a className="nav-cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </nav>
        </div>
      </header>

      <section
        className="legacy-hero relative pt-24 md:pt-32 px-6 flex flex-col items-center overflow-visible bg-brand-primary rounded-b-[3rem] shadow-2xl"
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
            <span>Pronto em 5 a 7 dias</span>
            <span>·</span>
            <span>Sem mensalidade</span>
          </div>

          <h1 className="text-[10vw] md:text-[5.5vw] font-extrabold leading-[0.95] text-white mb-6 tracking-tight font-outfit">
            PÁGINAS RÁPIDAS QUE<br />
            <span className="text-blue-200">GERAM CONTATOS</span><br />
            NO WHATSAPP.
          </h1>

          <p className="text-base md:text-xl text-blue-50 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md mb-10">
            Crio landing pages, sites institucionais e lojas online em HTML ou Next.js, hospedados no Netlify ou Cloudflare no seu nome. Pagamento 50/50 ou integral, com contrato e Nota Fiscal opcionais.
          </p>

          <div className="flex flex-col items-center gap-4 relative z-30 mb-14">
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/monte-seu-site/index.html"
                className="group relative inline-flex items-center gap-4 px-8 py-4 bg-brand-secondary text-white rounded-full overflow-hidden shadow-[0_0_40px_rgba(15,23,42,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.5)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex flex-col text-left relative z-10">
                  <span className="legacy-hero-kicker text-[10px] font-mono font-bold uppercase tracking-widest leading-none mb-1">Veja quanto fica na hora</span>
                  <span className="text-base md:text-lg font-extrabold uppercase tracking-wider leading-none">Simular orçamento</span>
                </div>
                <span className="text-xl transform group-hover:translate-x-2 transition-transform relative z-10" aria-hidden="true">→</span>
              </a>

              <a
                href="#pacotes"
                className="inline-flex items-center gap-2 px-7 py-4 bg-white text-brand-secondary rounded-full text-sm font-extrabold uppercase tracking-wider shadow-lg hover:-translate-y-1 transition-all duration-200"
                style={{ color: '#0F172A' }}
              >
                Ver pacotes completos
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 bg-[#25D366] text-white rounded-full text-sm font-extrabold uppercase tracking-wider shadow-lg hover:bg-[#128C7E] hover:-translate-y-1 transition-all duration-200"
              >
                Chamar no WhatsApp ↗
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
          <p className="eyebrow">Como funciona</p>
          <h2>Do seu áudio no WhatsApp até o site publicado.</h2>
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

        <div className="cta-strip">
          <div className="cta-strip-copy">
            <strong>Quer ver quanto fica para o seu negócio?</strong>
            <span>Monte seu pacote em menos de 2 minutos ou tire suas dúvidas direto comigo no WhatsApp.</span>
          </div>
          <div className="cta-strip-actions">
            <a href="/monte-seu-site/index.html" className="cta-btn-primary">Simular orçamento →</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cta-btn-wa">Falar no WhatsApp ↗</a>
          </div>
        </div>
      </section>

      <section className="section pricing-section" id="pacotes">
        <div className="section-heading">
          <p className="eyebrow">Pacotes e valores</p>
          <h2>Preços abertos para você decidir sem surpresa.</h2>
          <p className="pricing-lead">
            Escolha o formato que combina com o momento do seu negócio. Todos os projetos saem prontos para celular, com domínio e hospedagem no seu nome.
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
            <strong>Após os 30 dias de suporte:</strong> sem mensalidade obrigatória. Se precisar de ajustes técnicos depois desse prazo, você contrata uma rodada avulsa por <strong>R$ 149</strong> ou o plano opcional de <strong>R$ 199/mês</strong> (sem fidelidade). O código permanece sob propriedade intelectual da PageMaster, licenciado para seu negócio em contrato.
          </div>
          <div className="cta-strip-actions">
            <a href="/monte-seu-site/index.html" className="pricing-footnote-link">
              Abrir simulador de orçamento ↗
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cta-btn-wa">
              Falar no WhatsApp ↗
            </a>
          </div>
        </div>
      </section>

      <section className="section portfolio-section" id="portfolio">
        <div className="section-heading portfolio-heading">
          <div>
            <p className="eyebrow">Projetos reais no ar</p>
            <h2>Abra cada site no celular e teste a velocidade.</h2>
          </div>
          <p>7 projetos reais desenvolvidos para clínicas, terapeutas, arquitetos, buffet, varejo e empresas.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <a
              className={`project-card${project.featured ? ' project-card-featured' : ''}`}
              href={project.href}
              key={project.title}
              target="_blank"
              rel="noopener noreferrer"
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

        <div className="cta-strip cta-strip-light">
          <div className="cta-strip-copy">
            <strong>Gostou do padrão de entrega?</strong>
            <span>Simule o valor do seu site agora ou mande uma mensagem para reservar sua vaga deste mês.</span>
          </div>
          <div className="cta-strip-actions">
            <a href="/monte-seu-site/index.html" className="cta-btn-primary">Simular orçamento →</a>
            <a href="#pacotes" className="pricing-footnote-link">Ver pacotes completos</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cta-btn-wa">Falar no WhatsApp ↗</a>
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="section-heading">
          <p className="eyebrow">Perguntas frequentes</p>
          <h2>Respostas diretas antes de fecharmos.</h2>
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
          <p className="eyebrow">Atendimento direto · máx. 6 vagas/mês</p>
          <h2>Me conte o que você vende. Eu respondo em até 2h úteis.</h2>
          <p>
            Preencha os campos abaixo para abrir sua mensagem pronta no WhatsApp com o pacote escolhido. Se preferir calcular antes, use o simulador de orçamento.
          </p>
          <div className="cta-strip-actions" style={{ marginTop: '1.75rem' }}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cta-btn-wa">
              Chamar direto no WhatsApp: (34) 9977-8403 ↗
            </a>
            <a href="/monte-seu-site/index.html" className="nav-cta-outline">
              Simular orçamento ↗
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="nome">Seu nome</label>
          <input
            id="nome"
            type="text"
            value={formData.nome}
            onChange={(event) => setFormData({ ...formData, nome: event.target.value })}
            placeholder="Como posso te chamar?"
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
            <option>LP Essencial (HTML) - R$ 490</option>
            <option>LP Express 7 Dias (Next.js) - R$ 790</option>
            <option>Loja Catálogo (Painel Admin + WhatsApp) - R$ 950</option>
            <option>Loja Online (Pagamento Direto no Site) - R$ 1.300</option>
            <option>Institucional ou Sistema Web - R$ 1.190</option>
            <option>Projeto Personalizado - Sob análise</option>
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
            placeholder="Qual o seu ramo e o que você espera do site?"
            required
          />

          <button type="submit">Enviar no WhatsApp ↗</button>
        </form>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top"><span>P</span>M.</a>
        <p>PageMaster · Sites, landing pages e lojas online em Uberlândia (MG) e todo o Brasil.</p>
        <p>© 2026</p>
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float"
        aria-label="Falar no WhatsApp com a PageMaster"
      >
        <span>WhatsApp</span>
        <span aria-hidden="true">↗</span>
      </a>
    </main>
  );
}
