import { faqs, projects } from './siteData';

export const PRODUCT_PAGES = {
  'landing-page': {
    focusId: 'lp',
    slug: '/landing-page',
    theme: 'cobalt',
    heroImage: '/assets/images/hero-landing-page.jpg',
    heroImageAlt: 'Ambiente minimalista de criação de landing pages em azul e preto',
    metaTitle: 'Landing Page Presença Express (R$ 490) ou Next.js (R$ 790) | PageMaster',
    metaDescription:
      'LP Presença Express (R$ 490) com Google Meu Negócio, Pixel Meta e entrega em 5 dias úteis, ou LP Express Next.js (R$ 790) com domínio .com.br incluso. Sem mensalidade.',
    badge: 'Landing Page · R$ 490 (Presença Express) ou R$ 790 (Next.js) · 5 a 7 dias',
    title: 'Landing Page rápida para aparecer no Google e fechar no WhatsApp.',
    lead: 'Feita sob medida para quem anuncia no Google ou Meta Ads e quer substituir o Linktree amador. Sem mensalidade, com contrato incluso, hospedagem na sua conta do Netlify ou Cloudflare e ajustes pós-30 dias tabelados a partir de R$ 20.',
    highlights: [
      'Google Meu Negócio incluso',
      'Ajustes pós-30d: R$ 20 / 40 / 60',
      'Pagamento 50/50 após a prévia',
    ],
    optionsTitle: 'Duas opções de Landing Page com preço fechado.',
    optionsSubtitle:
      'Escolha a LP Presença Express (R$ 490) para ir ao ar em até 5 dias com Google Meu Negócio e Pixel prontos, ou a LP Express em Next.js (R$ 790) com 1º ano de domínio .com.br incluso.',
    cards: [
      {
        id: 'lp-essencial',
        tag: 'Presença Express · até 5 dias úteis',
        name: 'LP Presença Express (HTML)',
        price: 'R$ 490',
        billing: 'Pagamento único (50/50 após a prévia no celular ou integral).',
        description:
          'Mini site de autoridade rápido no 4G + Google Meu Negócio otimizado + Pixel/GTM, pronto para atrair e converter clientes no WhatsApp.',
        featured: true,
        items: [
          'Landing page em HTML puro sob medida + otimização do Google Meu Negócio',
          'Briefing rápido por áudio no WhatsApp (eu organizo os textos e o visual)',
          'Pixel Meta, Google Tag Manager e botão de WhatsApp com mensagem pronta',
          'Contrato formal com prazo de até 5 dias úteis e Nota Fiscal opcional',
          'Hospedagem gratuita no Netlify ou Cloudflare na sua conta',
          '30 dias de suporte grátis (depois: ajustes tabelados em R$ 20, R$ 40 ou R$ 60)',
        ],
        ctaLabel: 'Fechar LP Presença Express',
        whatsappMessage:
          'Olá, PageMaster! Vi a página de Landing Page e escolhi a *LP Presença Express (HTML + Google Meu Negócio + Pixel) - R$ 490* (até 5 dias úteis, pagamento único sem mensalidade). Quero verificar vaga para começar.',
      },
      {
        id: 'lp-express',
        tag: 'Next.js · SEO avançado · até 7 dias úteis',
        name: 'LP Express 7 Dias (Next.js)',
        price: 'R$ 790',
        billing: 'Pagamento único (50/50 após a prévia ou integral).',
        description:
          'Tudo da Presença Express em código Next.js de alta performance, com copy completa de vendas e 1º ano de domínio .com.br no seu nome.',
        featured: false,
        items: [
          'Tudo da Presença Express (Google Meu Negócio + Pixel Meta + GTM)',
          'Copy completa de vendas escrita a partir de um áudio seu de 10 min',
          'Código em Next.js pronto para SEO avançado e futuras páginas',
          '1º ano de domínio .com.br incluso no seu CPF ou CNPJ',
          'Contrato formal, hospedagem gratuita no Netlify ou Cloudflare na sua conta',
          '30 dias de suporte grátis (depois: ajustes tabelados em R$ 20, R$ 40 ou R$ 60)',
        ],
        ctaLabel: 'Fechar LP Express Next.js',
        whatsappMessage:
          'Olá, PageMaster! Vi a página de Landing Page e escolhi a *LP Express 7 Dias (Next.js + Domínio .com.br + Google Meu Negócio) - R$ 790*. Quero verificar vaga para fechar.',
      },
    ],
    projectIds: [
      'instituto-ferreira-filippo',
      'cris-teixeira-camuflagem',
      'dr-marcio-irber',
      'ecap-jr',
    ],
    faqIndices: [1, 3, 6, 7, 4, 5],
  },

  'filtro-whatsapp': {
    focusId: 'filtro',
    slug: '/filtro-whatsapp',
    theme: 'cobalt',
    heroImage: '/assets/images/hero-filtro-whatsapp.jpg',
    heroImageAlt: 'Smartphone com fluxo de qualificação de contatos em iluminação azul e preta',
    demoVideo: {
      src: '/assets/videos/filtro-whatsapp-motion.mp4',
      poster: '/assets/videos/filtro-whatsapp-poster.png',
      title: 'Veja na prática: Landing Page completa + Filtro no contato.',
      subtitle:
        'O cliente conhece todo o seu serviço na página, clica em entrar em contato, responde o que precisa com valor e prazo e chega pronto no seu WhatsApp.',
    },
    metaTitle: 'PageMaster Filtro WhatsApp (R$ 690 ou R$ 990) | PageMaster',
    metaDescription:
      'Landing page completa em Next.js com filtro inteligente ao clicar em contato (serviço, valor e prazo). Versão Base (R$ 690) e Pro com Mini Painel + Placar (R$ 990).',
    badge: 'Filtro WhatsApp · R$ 690 Base ou R$ 990 Pro · LP Completa + Triagem',
    title: 'Landing Page completa que filtra o cliente antes de abrir seu WhatsApp.',
    lead: 'Seu cliente navega por toda a página, conhece seus serviços e provas, e quando clica em entrar em contato abre um filtro perguntando o que ele quer, mostrando valor e prazo. Ele chega no seu WhatsApp pronto para fechar.',
    highlights: [
      'Landing Page completa',
      'Filtro de serviço, valor e prazo',
      'Mini Painel pelo celular (Pro)',
    ],
    optionsTitle: 'Escolha a versão do PageMaster Filtro WhatsApp.',
    optionsSubtitle:
      'As duas versões incluem a landing page completa em Next.js, filtro inteligente no botão de contato, Pixel Meta, GTM e 1º ano de domínio .com.br sem mensalidade.',
    cards: [
      {
        id: 'filtro-base',
        tag: 'LP Completa + Filtro · até 7 dias úteis',
        name: 'Filtro WhatsApp Base',
        price: 'R$ 690',
        billing: 'Pagamento único (50/50 após a prévia ou integral).',
        description:
          'Landing page completa em Next.js com todas as informações do seu serviço + filtro inteligente no botão de contato.',
        featured: false,
        items: [
          'Landing page completa em Next.js (serviços, provas, portfólio e FAQ)',
          'Ao clicar em contato, abre o filtro perguntando serviço, valor e prazo',
          'Lead chega no seu WhatsApp com a ficha pronta para fechar',
          'Textos montados a partir de um áudio seu de 10 minutos',
          'Pixel Meta, Google Tag Manager e 1º ano de domínio .com.br',
          'Hospedagem gratuita no Netlify ou Cloudflare e 30 dias de suporte',
        ],
        ctaLabel: 'Fechar Filtro Base no WhatsApp',
        whatsappMessage:
          'Olá, PageMaster! Vi a página do Filtro WhatsApp e escolhi o *Filtro WhatsApp Base (Landing Page Completa + Triagem) - R$ 690* (pagamento único sem mensalidade). Quero verificar vaga para montar o meu.',
      },
      {
        id: 'filtro-pro',
        tag: 'Mais completo · Mini Painel + Placar',
        name: 'Filtro WhatsApp Pro',
        price: 'R$ 990',
        billing: 'Pagamento único (50/50 após a prévia ou integral).',
        description:
          'Tudo da versão Base mais autonomia para trocar ofertas pelo celular e acompanhar suas conversões em tempo real.',
        featured: true,
        items: [
          'Tudo que está incluso no Filtro WhatsApp Base',
          'Mini Painel pelo celular para trocar oferta, foto e avisos sem mexer no código',
          'Placar de conversão (visitas da página para cliques qualificados no WhatsApp)',
          'Pixel Meta, Google Tag Manager e 1º ano de domínio .com.br',
          'Hospedagem gratuita no Netlify ou Cloudflare na sua conta',
          '30 dias de suporte após publicação, sem mensalidade obrigatória',
        ],
        ctaLabel: 'Fechar Filtro Pro no WhatsApp',
        whatsappMessage:
          'Olá, PageMaster! Vi a página do Filtro WhatsApp e escolhi o *Filtro WhatsApp Pro (Com Mini Painel + Placar) - R$ 990*. Quero verificar vaga para fechar.',
      },
    ],
    projectIds: [
      'instituto-ferreira-filippo',
      'cris-teixeira-camuflagem',
      'dr-marcio-irber',
    ],
    faqIndices: [0, 7, 3, 4, 5],
  },

  'loja-online': {
    focusId: 'loja',
    slug: '/loja-online',
    theme: 'obsidian',
    heroImage: '/assets/images/hero-loja-online.jpg',
    heroImageAlt: 'Cenário minimalista de loja online e embalagens em preto, branco e azul',
    metaTitle: 'Loja Online e Catálogo com Painel (R$ 950 ou R$ 1.300) | PageMaster',
    metaDescription:
      'Loja catálogo com painel admin próprio (R$ 950 com pedidos no WhatsApp ou R$ 1.300 com pagamento por PIX e cartão direto no site). Sem comissão e sem mensalidade.',
    badge: 'Loja Online · Painel Admin Próprio · Zero comissão por venda',
    title: 'Sua loja online com painel próprio, sem mensalidade e sem comissão.',
    lead: 'Você cadastra, altera preços e pausa produtos sozinho no painel administrativo. Escolha receber os pedidos organizados no WhatsApp (R$ 950) ou vender com PIX e cartão direto no site (R$ 1.300).',
    highlights: [
      'Painel admin incluso',
      '0% de comissão por venda',
      'WhatsApp ou PIX e cartão',
    ],
    optionsTitle: 'Escolha como seus clientes vão finalizar a compra.',
    optionsSubtitle:
      'Nas duas opções você recebe o catálogo completo com seus produtos e painel administrativo para gerenciar tudo sozinho.',
    cards: [
      {
        id: 'loja-catalogo',
        tag: 'Modelo Base · Pedidos no WhatsApp',
        name: 'Loja Catálogo (WhatsApp)',
        price: 'R$ 950',
        billing: 'Pagamento único (50/50 após a prévia ou integral).',
        description:
          'O cliente escolhe os itens, monta o carrinho e envia o pedido pronto direto no seu WhatsApp.',
        featured: false,
        items: [
          'Catálogo organizado com fotos, preços, variações e categorias',
          'Painel admin para você cadastrar, editar preços e pausar itens',
          'Carrinho envia o resumo completo do pedido no seu WhatsApp',
          '1º ano de domínio .com.br no seu CPF ou CNPJ',
          'Hospedagem gratuita no Netlify ou Cloudflare na sua conta',
          'Sem mensalidade obrigatória e 30 dias de suporte',
        ],
        ctaLabel: 'Fechar Loja Catálogo no WhatsApp',
        whatsappMessage:
          'Olá, PageMaster! Vi a página de Loja Online e escolhi a *Loja Catálogo (Painel Admin + Pedidos no WhatsApp) - R$ 950* (pagamento único, sem comissão). Quero verificar vaga para começar.',
      },
      {
        id: 'loja-checkout',
        tag: 'Completo · PIX e Cartão no site',
        name: 'Loja Online (Pagamento no Site)',
        price: 'R$ 1.300',
        billing: 'Pagamento único (50/50 após a prévia ou integral).',
        description:
          'Tudo da Loja Catálogo + checkout integrado para o cliente pagar por PIX ou cartão direto no site.',
        featured: true,
        items: [
          'Catálogo completo com fotos, preços e categorias',
          'Painel admin para gerenciar produtos e estoque sozinho',
          'Checkout configurado para pagamento por PIX e cartão direto no site',
          '1º ano de domínio .com.br no seu CPF ou CNPJ',
          'Hospedagem gratuita no Netlify ou Cloudflare na sua conta',
          'Sem mensalidade obrigatória e 30 dias de suporte',
        ],
        ctaLabel: 'Fechar Loja Online no WhatsApp',
        whatsappMessage:
          'Olá, PageMaster! Vi a página de Loja Online e escolhi a *Loja Online com Pagamento Direto no Site (PIX e Cartão + Painel Admin) - R$ 1.300*. Quero verificar vaga para fechar.',
      },
    ],
    projectIds: ['ninno-mercado', 'casa-pronta-udi'],
    faqIndices: [2, 3, 4, 5],
  },

  'site-sistema': {
    focusId: 'institucional',
    slug: '/site-sistema',
    theme: 'obsidian',
    heroImage: '/assets/images/hero-site-sistema.jpg',
    heroImageAlt: 'Estúdio arquitetônico moderno com notebook para sites e sistemas web',
    metaTitle: 'Site Institucional ou Sistema Web (R$ 1.190) | PageMaster',
    metaDescription:
      'Site institucional de até 5 páginas em Next.js ou sistema web sob medida (agendamento 24h ou cardápio digital) por R$ 1.190 sem mensalidade.',
    badge: 'Site Institucional ou Sistema Web · R$ 1.190 · até 10 dias úteis',
    title: 'Site institucional em Next.js ou sistema web sob medida para sua empresa.',
    lead: 'Para clínicas, escritórios, consultorias, restaurantes e empresas que precisam de autoridade no Google ou um sistema próprio de agendamento 24h ou cardápio digital sem pagar comissão.',
    highlights: [
      'Next.js com SEO local',
      'Entrega em até 10 dias úteis',
      'Contrato e NF opcionais',
    ],
    optionsTitle: 'Dois formatos pelo mesmo valor fixo de R$ 1.190.',
    optionsSubtitle:
      'Escolha entre um site institucional completo de até 5 páginas ou uma página integrada com sistema de agendamento 24h ou cardápio digital.',
    cards: [
      {
        id: 'site-institucional',
        tag: 'Empresas e clínicas · até 5 páginas',
        name: 'Site Institucional (Next.js)',
        price: 'R$ 1.190',
        billing: 'Pagamento único (50/50 após a prévia ou integral).',
        description:
          'Apresente sua empresa, serviços, equipe e diferenciais com visual sob medida e base pronta para o Google.',
        featured: false,
        items: [
          'Até 5 páginas em Next.js sob medida (Início, Serviços, Sobre, etc.)',
          'Textos estruturados a partir de um áudio seu de 10 minutos',
          'SEO técnico, dados estruturados e leitura limpa no celular',
          '1º ano de domínio .com.br e hospedagem no Netlify ou Cloudflare',
          'Contrato de prestação de serviços e Nota Fiscal opcionais',
          'Entrega em até 10 dias úteis e 30 dias de suporte',
        ],
        ctaLabel: 'Fechar Site Institucional no WhatsApp',
        whatsappMessage:
          'Olá, PageMaster! Vi a página de Site e Sistema e escolhi o *Site Institucional (até 5 páginas em Next.js) - R$ 1.190*. Quero verificar vaga para começar.',
      },
      {
        id: 'sistema-web',
        tag: 'Agendamento 24h ou Cardápio',
        name: 'Sistema Web Sob Medida',
        price: 'R$ 1.190',
        billing: 'Pagamento único (50/50 após a prévia ou integral).',
        description:
          'Agendamento online por horário ou cardápio digital com pedido pronto no WhatsApp, sem comissão por pedido.',
        featured: true,
        items: [
          'Sistema de agendamento 24h ou cardápio digital interativo',
          'Resumo do agendamento ou pedido enviado direto no seu WhatsApp',
          'Zero comissão por venda e zero mensalidade obrigatória',
          '1º ano de domínio .com.br e hospedagem no Netlify ou Cloudflare',
          'Contrato de prestação de serviços e Nota Fiscal opcionais',
          'Entrega em até 10 dias úteis e 30 dias de suporte',
        ],
        ctaLabel: 'Fechar Sistema Web no WhatsApp',
        whatsappMessage:
          'Olá, PageMaster! Vi a página de Site e Sistema e escolhi o *Sistema Web (Agendamento 24h ou Cardápio Digital) - R$ 1.190*. Quero verificar vaga para montar o meu.',
      },
    ],
    projectIds: [
      'ecossistema-isablack',
      'carlos-alberto-arquitetura',
      'cr-buffet',
    ],
    faqIndices: [1, 3, 4, 5, 6],
  },
};

export function getProductPageProjects(projectIds) {
  return projects.filter((item) => projectIds.includes(item.id));
}

export function getProductPageFaqs(faqIndices) {
  return faqIndices.map((idx) => faqs[idx]).filter(Boolean);
}
