'use client';

import { useState } from 'react';

const packages = [
  {
    badge: 'Entrada enxuta · 5 dias úteis',
    name: 'LP Essencial',
    price: 'R$ 490',
    billing: 'pagamento único · sem mensalidade obrigatória',
    description: 'Para quem já tem a oferta clara e quer colocar uma página profissional e rápida no ar direto pro WhatsApp, sem cara de template.',
    featured: false,
    items: [
      'Landing page enxuta em Next.js (até 4 seções de conversão)',
      'Visual profissional adaptado à sua marca (zero cara de amador)',
      'Botão WhatsApp com mensagem pré-pronta + carregamento <1s no 4G',
      'Você envia os textos base e fotos; eu organizo e publico',
      'Hospedagem gratuita Vercel + código-fonte 100% no seu nome',
      'Entrega em até 5 dias úteis + 30 dias de suporte para ajustes',
    ],
    ctaLabel: 'Quero a LP Essencial',
    selectValue: 'LP Essencial — R$ 490',
  },
  {
    badge: 'Mais escolhido · 6 vagas/mês',
    name: 'LP Express 7 Dias (Completa)',
    price: 'R$ 790',
    billing: 'pagamento único · chave na mão, sem mensalidade',
    description: 'Para quem roda anúncios (Meta/Google Ads) ou não tem tempo para escrever textos e quer tudo resolvido com um áudio de 10 minutos.',
    featured: true,
    items: [
      'Briefing por áudio de 10 min no WhatsApp (nós escrevemos toda a copy)',
      'Design sob medida focado em conversão + todas as seções necessárias',
      'Código Next.js ultra-rápido no 4G + botão WhatsApp rastreado',
      'Kit Rastreamento: Pixel Meta + Google Tag Manager configurados',
      '1º ano de domínio .com.br + hospedagem + código 100% no seu nome',
      '30 dias de suporte inclusos + manual rápido de edição',
    ],
    ctaLabel: 'Quero a LP Express Completa',
    selectValue: 'LP Express 7 Dias (Completa) — R$ 790',
  },
  {
    badge: 'Site Completo ou Sistema',
    name: 'Institucional ou Sistema Web',
    price: 'R$ 1.190',
    billing: 'pagamento único · sem comissão por pedido',
    description: 'Escolha entre um Site Institucional multi-páginas ou uma página com sistema integrado (Cardápio, Catálogo ou Agendamento 24h).',
    featured: false,
    items: [
      'Site Institucional (até 5 páginas) OU LP + Sistema Web',
      'Sistemas: Cardápio Digital sem comissão, Catálogo ou Agendamento 24h',
      'Pixel Meta, Google Tag Manager e SEO local estruturado',
      '1º ano de domínio .com.br + hospedagem + código no seu nome',
      'Manual rápido de edição + 30 dias de suporte pós-publicação',
      'Entrega garantida em contrato em até 10 dias úteis',
    ],
    ctaLabel: 'Quero Institucional ou Sistema',
    selectValue: 'Institucional ou Sistema Web — R$ 1.190',
  },
];

const steps = [
  {
    number: '01',
    title: 'Você manda um áudio de 10 minutos',
    description: 'Sem formulários gigantes nem precisar escrever texto. Você explica seu negócio pelo WhatsApp e eu cuido da copy, da estrutura e do design.',
  },
  {
    number: '02',
    title: 'Aprova o visual antes de pagar',
    description: 'Você vê a prévia visual do seu projeto no ar. Só paga os primeiros 50% depois de aprovar o layout — risco zero de levar bolo ou receber algo amador.',
  },
  {
    number: '03',
    title: 'No ar em até 7 dias úteis, 100% seu',
    description: 'Publico no seu domínio .com.br com Pixel, GTM e botão de WhatsApp testados. Você paga os 50% finais na entrega e fica com domínio, hospedagem e código no seu nome.',
  },
];

const guarantees = [
  {
    kicker: 'Risco zero na entrada',
    title: '50% só após aprovar o visual',
    description: 'Você não paga 100% adiantado. Só faz o primeiro pagamento depois de ver e aprovar a prévia da sua página.',
  },
  {
    kicker: 'Prazo em contrato',
    title: '7 dias úteis ou 50% de desconto',
    description: 'Após receber seu áudio e materiais, o prazo é garantido em contrato. Se atrasar por culpa minha, 50% de desconto automático na parcela final.',
  },
  {
    kicker: 'Zero prisão',
    title: 'Domínio e código no seu nome',
    description: 'Registro o domínio .com.br no seu CPF/CNPJ, publico na sua conta Vercel gratuita e entrego o código-fonte. O site é 100% seu.',
  },
  {
    kicker: 'Transparência no dia 31',
    title: 'Sem mensalidade obrigatória',
    description: '30 dias de suporte inclusos + manual para editar textos sozinho. Depois disso, ajuste avulso fixo (R$ 149) ou manutenção opcional (R$ 199/mês).',
  },
];

const projects = [
  {
    title: 'Ecossistema IsaBlack',
    category: 'Site institucional',
    description: 'Arquitetura, mídia, conteúdo e ensino reunidos em uma experiência digital editorial.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=82',
    href: 'https://www.isablack.com.br/',
    featured: true,
  },
  {
    title: 'Dr. Marcio Irber',
    category: 'Landing page médica',
    description: 'Autoridade profissional, serviços e agendamento organizados em uma jornada simples.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=82',
    href: 'https://drmarcioirber.com.br/',
    featured: true,
  },
  {
    title: 'Carlos Alberto Arquitetura',
    category: 'Site institucional',
    description: 'Portfólio de arquitetura apresentado com foco visual e navegação objetiva.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=82',
    href: 'https://carlosalbertoarquitetura.com.br',
  },
  {
    title: 'CR Buffet',
    category: 'Institucional + cardápio',
    description: 'Apresentação do buffet integrada a um cardápio online fácil de consultar.',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=82',
    href: 'https://crbuffet.com.br',
  },
  {
    title: 'Ecap Jr',
    category: 'Landing page institucional',
    description: 'Página institucional para comunicar serviços, equipe e posicionamento da empresa júnior.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=82',
    href: 'https://ecapjr.com.br',
  },
  {
    title: 'Casa Pronta Udi',
    category: 'Catálogo interativo',
    description: 'Catálogo digital sob medida para apresentar produtos e gerar pedidos com menos atrito.',
    image: 'https://www.paulomauro.com.br/wp-content/uploads/2023/02/paulomauro-blog-capa-como-economizar-em-moveis-planejados.jpg',
    href: 'https://casaprontaudia.com.br/',
  },
  {
    title: 'Agenda Automática',
    category: 'Simulador · Agendamento',
    description: 'Fluxo de agendamento online disponível 24 horas para serviços e consultas.',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=82',
    href: '/agendamento',
  },
  {
    title: 'Cardápio Digital',
    category: 'Simulador · Delivery direto',
    description: 'Cardápio interativo integrado ao WhatsApp, sem comissão por pedido.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=82',
    href: '/catalogo',
  },
];

const faqs = [
  {
    question: 'E depois dos 30 dias de suporte? Fico na mão se precisar mudar algo?',
    answer: 'Não. Você recebe um manual prático para alterar textos e ofertas quando quiser, sem depender de ninguém. Se preferir que eu faça alterações depois dos 30 dias, a regra é 100% transparente: R$ 149 por rodada avulsa de ajustes ou plano opcional de manutenção contínua por R$ 199/mês (sem fidelidade).',
  },
  {
    question: 'O domínio, a hospedagem e o código ficam no meu nome?',
    answer: 'Sim, 100%. O domínio .com.br (1º ano incluso no pacote) é registrado diretamente no seu CPF/CNPJ no Registro.br, a hospedagem roda na sua própria conta gratuita da Vercel e o código-fonte é entregue a você. Sem prisão e sem taxa surpresa.',
  },
  {
    question: 'Quem escreve os textos da página? Eu não tenho tempo para isso.',
    answer: 'Eu escrevo. Você só precisa mandar um áudio de 10 minutos no WhatsApp contando sobre seu serviço, seus diferenciais e o perfil dos seus clientes. A partir disso, estruturo toda a redação focada em conversão (copy) e submeto para sua aprovação.',
  },
  {
    question: 'Por que investir em uma landing page em Next.js se já uso Linktree ou posso tentar no Wix?',
    answer: 'Se você anuncia no Meta ou Google Ads, cada segundo de carregamento no 4G custa cliques perdidos. Páginas em Next.js carregam em menos de 1 segundo, passam autoridade imediata, filtram curiosos e vêm com Pixel Meta + Google Tag Manager configurados para o algoritmo otimizar suas campanhas.',
  },
  {
    question: 'Como funciona o pagamento 50/50 e a garantia de 7 dias úteis?',
    answer: 'Assinamos um contrato simples de 1 página. Você envia o áudio e suas fotos/logo, eu monto a prévia visual e você só paga os primeiros 50% depois de aprovar o layout. Os 50% finais só são pagos com o site no ar. Se a entrega passar de 7 dias úteis por culpa minha, você recebe 50% de desconto automático na parcela final.',
  },
  {
    question: 'Por que apenas 6 vagas por mês?',
    answer: 'Porque não terceirizo seu projeto para estagiários nem uso linha de montagem. Eu mesmo projeto, escrevo a estrutura e programo cada página diretamente com você — limitar a 6 vagas mensais é o que garante o prazo de 7 dias úteis e o padrão de acabamento.',
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    nome: '',
    servico: 'LP Express 7 Dias (Completa) — R$ 790',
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
            Landing pages e sites em Next.js com preço fechado de R$ 490 a R$ 1.190, sem mensalidade obrigatória e 100% no seu nome. Você só paga 50% depois de aprovar o visual.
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
            Esqueça cobranças separadas por texto, botão ou pixel. Todo projeto já sai completo, rápido no celular e 100% no seu nome.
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
            <strong>Transparência após os 30 dias inclusos:</strong> sem mensalidade obrigatória. Você recebe manual para editar sozinho ou, quando precisar, contrata ajuste avulso fixo (<strong>R$ 149</strong>) ou manutenção contínua opcional (<strong>R$ 199/mês</strong>, sem fidelidade).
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
            <option>LP Essencial — R$ 490</option>
            <option>LP Express 7 Dias (Completa) — R$ 790</option>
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
