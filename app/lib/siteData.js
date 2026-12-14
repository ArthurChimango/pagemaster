export const WHATSAPP_NUMBER = '5534999778403';

export const WHATSAPP_DISPLAY = '(34) 99977-8403';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl(
  'Olá! Vim pelo site da PageMaster e quero conversar sobre um projeto para o meu negócio.'
);

export const SIMULATOR_URL = '/monte-seu-site/index.html';

export const INSTAGRAM_URL = 'https://www.instagram.com/pagemaster26/';

export const BRAND_LOGOS = {
  horizontalDark:
    '/assets/logos/logo_pagemaster-brand_horizontal_20261209_dark.svg',
  horizontalLight:
    '/assets/logos/logo_pagemaster-brand_horizontal_20261209_light.svg',
  markCobalt:
    '/assets/logos/logo_pagemaster-brand_mark-cobalt_20261209.svg',
  monoWhite:
    '/assets/logos/logo_pagemaster-brand_monochrome_20261209_white.svg',
};

export const heroSpecs = [
  { label: 'Investimento', value: 'A partir de R$ 490' },
  { label: 'Entrega', value: '5 a 10 dias úteis' },
  { label: 'Pagamento', value: 'Sem mensalidade' },
  { label: 'Agenda', value: 'Até 6 vagas/mês' },
];

export const webSystems = [
  {
    id: 'sistemas-sob-medida',
    index: '01',
    icon: 'calendar-linear',
    title: 'Sistemas web sob medida',
    stack: 'Next.js · Agendamento 24h · Cardápio digital',
    priceHint: 'A partir de R$ 1.190',
    packageValue: 'Institucional ou Sistema Web - R$ 1.190',
    summary:
      'Agendamento online 24h, cardápios digitais e pedidos de orçamento enviados no WhatsApp, sem comissão por venda nem mensalidade.',
    bullets: [
      'Agenda por horário ou cardápio com filtro no celular',
      'Resumo do pedido enviado direto no seu WhatsApp',
      'Hospedagem gratuita no Netlify ou Cloudflare na sua conta',
    ],
  },
  {
    id: 'lojas-catalogos',
    index: '02',
    icon: 'shop-2-linear',
    title: 'Lojas online e catálogos com painel',
    stack: 'Painel admin · WhatsApp ou PIX e cartão',
    priceHint: 'R$ 950 ou R$ 1.300',
    packageValue: 'Loja Catálogo (Painel Admin + WhatsApp) - R$ 950',
    summary:
      'Catálogo com painel próprio para você cadastrar, editar preços e pausar itens sozinho. Escolha pedidos no WhatsApp ou pagamento direto no site.',
    bullets: [
      'Você cadastra, muda preços e pausa produtos no painel',
      'Modelo base (R$ 950): o cliente monta o carrinho e envia no WhatsApp',
      'Upgrade (R$ 1.300): pagamento por PIX e cartão direto no site',
    ],
  },
  {
    id: 'landing-pages',
    index: '03',
    icon: 'bolt-circle-linear',
    title: 'Landing pages para anúncios',
    stack: 'HTML puro ou Next.js · Pixel Meta + GTM',
    priceHint: 'R$ 490 ou R$ 790',
    packageValue: 'LP Express 7 Dias (Next.js) - R$ 790',
    summary:
      'Páginas leves para tráfego no Google e Meta Ads. Abrem rápido no 4G e medem os cliques no seu botão de WhatsApp.',
    bullets: [
      'Briefing por áudio de 10 minutos no WhatsApp na LP Express',
      'Pixel Meta, Google Tag Manager e cliques no WhatsApp configurados',
      '1º ano de domínio .com.br incluso no pacote Next.js',
    ],
  },
  {
    id: 'sites-institucionais',
    index: '04',
    icon: 'server-square-linear',
    title: 'Sites institucionais',
    stack: 'Next.js · Até 5 páginas · SEO local',
    priceHint: 'R$ 1.190',
    packageValue: 'Institucional ou Sistema Web - R$ 1.190',
    summary:
      'Para clínicas, escritórios, consultorias e empresas B2B apresentarem serviços e equipe com domínio .com.br no próprio CPF ou CNPJ.',
    bullets: [
      'Até 5 páginas feitas em Next.js sob medida',
      'SEO técnico, dados estruturados e leitura limpa no celular',
      'Entrega em até 10 dias úteis, com contrato e Nota Fiscal opcionais',
    ],
  },
];

export const packages = [
  {
    id: 'lp-essencial',
    tag: 'HTML puro · até 5 dias úteis',
    name: 'LP Essencial (HTML)',
    price: 'R$ 490',
    billing: 'Pagamento único (50/50 ou integral). Sem mensalidade.',
    description:
      'A opção mais econômica para colocar uma oferta no ar com carregamento rápido no celular.',
    featured: false,
    items: [
      'Landing page em HTML puro com até 4 seções',
      'Visual montado com as cores e a identidade da sua marca',
      'Botão de WhatsApp com mensagem pronta para o cliente enviar',
      'Você manda os textos e as fotos; eu organizo e publico',
      'Hospedagem gratuita no Netlify ou Cloudflare na sua conta',
      'Entrega em até 5 dias úteis e 30 dias de suporte',
    ],
    ctaLabel: 'Escolher LP Essencial',
    selectValue: 'LP Essencial (HTML) - R$ 490',
  },
  {
    id: 'lp-express',
    tag: 'Next.js · até 6 vagas/mês',
    name: 'LP Express 7 Dias (Next.js)',
    price: 'R$ 790',
    billing: 'Pagamento único (50/50 ou integral). Sem mensalidade.',
    description:
      'Em Next.js, para quem anuncia no Google ou Meta Ads e prefere mandar um áudio em vez de escrever os textos.',
    featured: true,
    items: [
      'Você manda um áudio de 10 minutos no WhatsApp e eu escrevo os textos',
      'Código em Next.js, pronto para SEO e futuras páginas',
      'Layout montado para a sua oferta, sem modelo engessado',
      'Pixel Meta, Google Tag Manager e cliques no WhatsApp medidos',
      '1º ano de domínio .com.br e hospedagem no Netlify ou Cloudflare no seu nome',
      'Entrega em até 7 dias úteis e 30 dias de suporte',
    ],
    ctaLabel: 'Escolher LP Express',
    selectValue: 'LP Express 7 Dias (Next.js) - R$ 790',
  },
  {
    id: 'filtro-whatsapp',
    tag: 'Novo · Landing Page + Filtro no Contato',
    name: 'Filtro WhatsApp (LP + Triagem)',
    price: 'R$ 690',
    billing: 'Base (R$ 690). Pro com Mini Painel e Placar: R$ 990.',
    description:
      'Landing page completa com todas as informações do seu serviço. Quando o cliente clica em entrar em contato, abre o filtro perguntando o que ele precisa, mostrando valor e prazo antes de ir pro WhatsApp.',
    featured: false,
    items: [
      'Landing page completa em Next.js com serviços, provas e portfólio',
      'Filtro inteligente ao clicar em contato (serviço, valor e prazo)',
      'Lead chega no seu WhatsApp com ficha pronta e já sabendo o valor',
      'Versão Pro (R$ 990): Mini Painel pelo celular + Placar de conversão ao vivo',
      'Pixel Meta, Google Tag Manager e 1º ano de domínio .com.br no seu nome',
      'Hospedagem gratuita no Netlify ou Cloudflare e 30 dias de suporte',
    ],
    ctaLabel: 'Escolher Filtro WhatsApp',
    selectValue: 'Filtro WhatsApp Base (LP + Triagem) - R$ 690',
  },
  {
    id: 'loja-online',
    tag: 'Loja online · painel admin',
    name: 'Loja Catálogo / Online',
    price: 'R$ 950',
    billing: 'Base no WhatsApp (R$ 950). Pagamento no site: R$ 1.300.',
    description:
      'Sua loja com painel para gerenciar produtos. Venda pelo WhatsApp sem comissão ou receba por PIX e cartão no site.',
    featured: false,
    items: [
      'Catálogo organizado com fotos, preços e categorias',
      'Painel admin para você cadastrar, editar e pausar itens',
      'Modelo base (R$ 950): carrinho envia o pedido pronto no WhatsApp',
      'Upgrade (R$ 1.300 total): checkout com PIX e cartão direto no site',
      '1º ano de domínio .com.br e hospedagem no Netlify ou Cloudflare no seu nome',
      'Sem mensalidade obrigatória e 30 dias de suporte',
    ],
    ctaLabel: 'Escolher Loja Online',
    selectValue: 'Loja Catálogo (Painel Admin + WhatsApp) - R$ 950',
  },
  {
    id: 'institucional-sistema',
    tag: 'Site ou sistema · Next.js',
    name: 'Institucional ou Sistema Web',
    price: 'R$ 1.190',
    billing: 'Pagamento único (50/50 ou integral). Sem comissão.',
    description:
      'Site institucional de até 5 páginas ou landing page com cardápio digital ou agendamento online em Next.js.',
    featured: false,
    items: [
      'Site institucional (até 5 páginas) ou página com sistema web',
      'Opções de sistema: cardápio digital ou agendamento 24h',
      'Pixel Meta, Google Tag Manager e SEO local configurados',
      '1º ano de domínio .com.br e hospedagem no Netlify ou Cloudflare no seu nome',
      'Entrega em até 10 dias úteis, com contrato e Nota Fiscal opcionais',
      '30 dias de suporte e ajustes depois de publicar',
    ],
    ctaLabel: 'Escolher Institucional ou Sistema',
    selectValue: 'Institucional ou Sistema Web - R$ 1.190',
  },
];

export const steps = [
  {
    number: '01',
    timing: 'Dia 1 · 10 min no WhatsApp',
    title: 'Você explica o que vende em um áudio de 10 minutos',
    description:
      'Sem formulários longos. Você conta como seu negócio funciona no WhatsApp, escolhe o pacote e eu cuido dos textos e do visual.',
  },
  {
    number: '02',
    timing: 'Dias 2 a 4 · Prévia visual',
    title: 'Você revisa a prévia e escolhe como pagar',
    description:
      'Eu envio a prévia do projeto para você testar. Se aprovar, escolhe entre pagar 50% agora e 50% na entrega ou quitar o valor integral.',
  },
  {
    number: '03',
    timing: 'Dias 5 a 7 · Publicação',
    title: 'Projeto publicado no Netlify ou Cloudflare',
    description:
      'Eu configuro o domínio .com.br, subo o projeto na sua conta de hospedagem e testo no celular antes de colocar no ar.',
  },
];

export const guarantees = [
  {
    icon: 'wallet',
    tag: 'Pagamento flexível',
    title: '50/50 após a prévia ou integral',
    description:
      'Você escolhe: paga metade depois de aprovar o visual e o restante na entrega, ou paga tudo de uma vez.',
  },
  {
    icon: 'document',
    tag: 'Formalização opcional',
    title: 'Contrato e Nota Fiscal opcionais',
    description:
      'Envio contrato de prestação de serviços e emito Nota Fiscal quando você ou sua empresa precisarem.',
  },
  {
    icon: 'shield',
    tag: 'Domínio e hospedagem seus',
    title: 'Domínio e hospedagem no seu nome',
    description:
      'O domínio .com.br fica no seu CPF ou CNPJ e a hospedagem na sua conta do Netlify ou Cloudflare. O código-fonte é propriedade da PageMaster, licenciado em contrato para uso do seu negócio.',
  },
  {
    icon: 'clock',
    tag: 'Sem mensalidade obrigatória',
    title: 'Suporte claro após 30 dias',
    description:
      'O projeto inclui 30 dias de suporte (e as lojas vêm com painel admin). Depois desse prazo, ajustes avulsos custam R$ 149 ou R$ 199/mês no plano opcional.',
  },
];

/**
 * Verified live client portfolio projects.
 * Image provenance: local project showcase media stored under /public/assets/.
 */
export const projects = [
  {
    id: 'instituto-ferreira-filippo',
    title: 'Instituto Ferreira Filippo',
    category: 'landing',
    categoryLabel: 'Landing page',
    segment: 'Saúde e terapia',
    description:
      'Landing page e páginas complementares para psicoterapia, constelação e mentorias.',
    image: '/assets/images/instituto-ferreira-filippo.webp',
    mobilePreview: '/assets/mobile-previews/instituto-ferreira-filippo.webp',
    alt: 'Consultório do Instituto Ferreira Filippo',
    href: 'https://institutoferreirafilippo.com.br/',
    domain: 'institutoferreirafilippo.com.br',
    featured: true,
    focalPosition: 'center 45%',
  },
  {
    id: 'ecossistema-isablack',
    title: 'Ecossistema IsaBlack',
    category: 'b2b',
    categoryLabel: 'Site institucional',
    segment: 'Arquitetura, mídia e ensino',
    description:
      'Site reunindo os projetos de arquitetura, mídia, conteúdo e ensino em um só endereço.',
    image: '/assets/projects/isablack.webp',
    mobilePreview: '/assets/mobile-previews/ecossistema-isablack.webp',
    alt: 'Isa Black no site Ecossistema IsaBlack',
    href: 'https://www.isablack.com.br/',
    domain: 'isablack.com.br',
    featured: true,
    focalPosition: 'center 10%',
  },
  {
    id: 'ninno-mercado',
    title: 'NINNO Mercado do Bebê',
    category: 'varejo',
    categoryLabel: 'Loja online',
    segment: 'Alimentação infantil e delivery',
    description:
      'Loja online de alimentação infantil natural com busca, filtros por faixa etária, promoções e sacola de pedidos.',
    image: '/assets/images/ninno-mercado.webp',
    mobilePreview: '/assets/mobile-previews/ninno-mercado.webp',
    alt: 'Página inicial da loja online NINNO Mercado do Bebê',
    href: 'https://ninnomercado.com.br/',
    domain: 'ninnomercado.com.br',
    featured: false,
    focalPosition: 'center top',
  },
  {
    id: 'cris-teixeira-camuflagem',
    title: 'Cris Teixeira Camuflagem',
    category: 'saude',
    categoryLabel: 'Landing page estética',
    segment: 'Estética e saúde',
    description:
      'Landing page de camuflagem estética de estrias e cicatrizes com resultados reais e agendamento de avaliação.',
    image: '/assets/images/cris-teixeira-camuflagem.webp',
    mobilePreview: '/assets/mobile-previews/cris-teixeira-camuflagem.webp',
    alt: 'Página inicial do site Cris Teixeira Camuflagem Estética',
    href: 'https://cristeixeiracamuflagem.com.br/',
    domain: 'cristeixeiracamuflagem.com.br',
    featured: false,
    focalPosition: 'center top',
  },
  {
    id: 'dr-marcio-irber',
    title: 'Dr. Marcio Irber',
    category: 'saude',
    categoryLabel: 'Landing page médica',
    segment: 'Medicina',
    description:
      'Apresentação médica, lista de procedimentos e agendamento pelo celular.',
    image: '/assets/images/dr-marcio-irber.jpg',
    mobilePreview: '/assets/mobile-previews/dr-marcio-irber.webp',
    alt: 'Recepção da clínica no site do Dr. Marcio Irber',
    href: 'https://drmarcioirber.com.br/',
    domain: 'drmarcioirber.com.br',
    featured: false,
    focalPosition: 'center 45%',
  },
  {
    id: 'carlos-alberto-arquitetura',
    title: 'Carlos Alberto Arquitetura',
    category: 'b2b',
    categoryLabel: 'Site institucional',
    segment: 'Arquitetura residencial',
    description:
      'Portfólio de projetos residenciais com destaque para as fotos e contato rápido.',
    image: '/assets/images/carlos-alberto.jpg',
    mobilePreview: '/assets/mobile-previews/carlos-alberto-arquitetura.webp',
    alt: 'Fachada residencial no portfólio Carlos Alberto Arquitetura',
    href: 'https://carlosalbertoarquitetura.com.br',
    domain: 'carlosalbertoarquitetura.com.br',
    featured: false,
    focalPosition: 'center 50%',
  },
  {
    id: 'cr-buffet',
    title: 'CR Buffet',
    category: 'gastronomia',
    categoryLabel: 'Institucional + cardápio',
    segment: 'Gastronomia e eventos',
    description:
      'Site do buffet integrado a um cardápio online para consulta no celular.',
    image: '/assets/images/cr-buffet.jpg',
    mobilePreview: '/assets/mobile-previews/cr-buffet.webp',
    alt: 'Mesa de buffet no site do CR Buffet',
    href: 'https://crbuffet.com.br',
    domain: 'crbuffet.com.br',
    featured: false,
    focalPosition: 'center 55%',
  },
  {
    id: 'ecap-jr',
    title: 'Ecap Jr',
    category: 'b2b',
    categoryLabel: 'Landing page institucional',
    segment: 'Empresa júnior',
    description:
      'Site institucional com serviços, projetos e apresentação da equipe.',
    image: '/assets/images/ecap-jr.jpg',
    mobilePreview: '/assets/mobile-previews/ecap-jr.webp',
    alt: 'Equipe da Ecap Jr em notebooks na página institucional',
    href: 'https://ecapjr.com.br',
    domain: 'ecapjr.com.br',
    featured: false,
    focalPosition: 'center 40%',
  },
  {
    id: 'casa-pronta-udi',
    title: 'Casa Pronta Udi',
    category: 'varejo',
    categoryLabel: 'Catálogo interativo',
    segment: 'Móveis planejados',
    description:
      'Catálogo online de móveis planejados voltado para pedidos de orçamento.',
    image: '/assets/images/casa-pronta-udi.jpg',
    mobilePreview: '/assets/mobile-previews/casa-pronta-udi.webp',
    alt: 'Sala planejada no catálogo Casa Pronta Udi',
    href: 'https://casaprontaudia.com.br/',
    domain: 'casaprontaudia.com.br',
    featured: false,
    focalPosition: 'center 55%',
  },
];

export const portfolioCategories = [
  { key: 'all', label: 'Todos' },
  { key: 'landing', label: 'Landing pages' },
  { key: 'b2b', label: 'B2B e arquitetura' },
  { key: 'saude', label: 'Saúde' },
  { key: 'gastronomia', label: 'Gastronomia' },
  { key: 'varejo', label: 'Varejo e catálogos' },
];

export const faqs = [
  {
    question: 'Como funciona o PageMaster Filtro WhatsApp (R$ 690 / R$ 990)?',
    answer:
      'Você recebe uma landing page completa com todas as informações do seu negócio. Quando o cliente clica em entrar em contato, abre um filtro perguntando o que ele precisa, mostrando o valor e o prazo desejado, e só então abre o WhatsApp com a ficha pronta. Na versão Base (R$ 690) você recebe a landing page completa com filtro, Pixel e GTM. Na versão Pro (R$ 990), entra o Mini Painel para trocar ofertas pelo celular sem mexer no código e o placar de conversão ao vivo.',
  },
  {
    question: 'Qual a diferença entre HTML puro (R$ 490) e Next.js (a partir de R$ 790)?',
    answer:
      'O HTML puro custa menos e atende bem quem precisa de uma página direta para uma oferta. Com Next.js, o site ganha base para SEO técnico, carregamento otimizado e espaço para crescer depois com novas páginas, loja ou sistema sem refazer o projeto.',
  },
  {
    question:
      'Qual a diferença entre a Loja Catálogo (R$ 950) e a Loja com Pagamento no Site (R$ 1.300)?',
    answer:
      'Nas duas opções você recebe a loja com seus produtos e um painel para cadastrar, editar e pausar itens sozinho. Na versão de R$ 950, o cliente monta o carrinho e o pedido chega pronto no seu WhatsApp. Na versão de R$ 1.300, eu configuro o checkout para receber PIX e cartão direto no site.',
  },
  {
    question: 'Como faço alterações depois dos 30 dias de suporte?',
    answer:
      'Em lojas e sistemas com painel, você atualiza produtos e preços sozinho. Para mudanças técnicas ou de layout após os 30 dias, você pode pedir um ajuste avulso por R$ 149 ou contratar o plano mensal de R$ 199, sem fidelidade.',
  },
  {
    question: 'O domínio, a hospedagem e o código ficam no meu nome?',
    answer:
      'O domínio .com.br (Registro.br) e a hospedagem (Netlify ou Cloudflare) ficam no seu nome e CPF ou CNPJ. O código-fonte é propriedade da PageMaster, licenciado em contrato para uso da sua empresa. Mudanças no código passam pela PageMaster ou exigem autorização prévia.',
  },
  {
    question: 'Você emite Nota Fiscal e faz contrato? Como funciona o pagamento?',
    answer:
      'Sim. Faço contrato de prestação de serviços e emito Nota Fiscal quando você precisar. No pagamento, você escolhe entre 50% depois de aprovar a prévia visual e 50% na entrega, ou pagamento integral.',
  },
  {
    question: 'Quem escreve os textos da página?',
    answer:
      'Na LP Express (R$ 790) e no pacote Institucional ou Sistema (R$ 1.190), eu escrevo os textos a partir de um áudio de 10 minutos que você manda no WhatsApp. Na LP Essencial em HTML (R$ 490), você envia os textos e fotos e eu monto a página.',
  },
  {
    question: 'Por que fazer uma landing page se eu já uso Linktree ou Wix?',
    answer:
      'Quem paga por clique no Google ou Meta Ads perde contatos quando a página demora para abrir no 4G. Uma página em HTML ou Next.js no Netlify ou Cloudflare abre rápido, passa seriedade e sai com Pixel Meta e Google Tag Manager medindo os cliques no WhatsApp.',
  },
];

export const packageSelectOptions = [
  'LP Essencial (HTML) - R$ 490',
  'LP Express 7 Dias (Next.js) - R$ 790',
  'Filtro WhatsApp Base (LP + Triagem) - R$ 690',
  'Filtro WhatsApp Pro (Com Painel + Placar) - R$ 990',
  'Loja Catálogo (Painel Admin + WhatsApp) - R$ 950',
  'Loja Online (Pagamento Direto no Site) - R$ 1.300',
  'Institucional ou Sistema Web - R$ 1.190',
  'Projeto Personalizado - Sob análise',
];

export const timelineOptions = [
  'Para esta semana (urgente)',
  'Nos próximos 15 dias',
  'Ainda estou pesquisando valores',
];

export const acquisitionOptions = [
  'Já rodo anúncios (Meta/Google Ads)',
  'Vou começar a anunciar agora',
  'Capto pelo Instagram / WhatsApp orgânico',
  'Indicação / Google local',
];

export const productFocusOptions = [
  {
    id: 'lp',
    href: '/landing-page',
    shortLabel: 'Landing Page',
    priceHint: 'R$ 490 ou R$ 790',
    shortDesc:
      'Página rápida para Google e Meta Ads com foco em gerar contatos no WhatsApp.',
    icon: 'bolt-circle-linear',
    pill: 'Landing Page · R$ 490 (HTML) ou R$ 790 (Next.js) · 5 a 7 dias',
    lead: 'Página rápida feita para anúncios no Google e Meta Ads, com botão de WhatsApp medido no Pixel e GTM. Escolha HTML puro (R$ 490) ou Next.js com textos escritos a partir de um áudio de 10 minutos (R$ 790).',
    pricingTitle: 'Escolha sua Landing Page e veja o valor exato.',
    pricingSummary:
      'Mostrando apenas os pacotes de Landing Page. Pagamento único (50/50 após a prévia ou integral), sem mensalidade.',
    portfolioSummary:
      'Landing pages reais no ar para clínicas, estética, saúde e empresas. Clique em qualquer projeto para abrir no celular.',
    packageIds: ['lp-essencial', 'lp-express'],
    projectIds: [
      'instituto-ferreira-filippo',
      'cris-teixeira-camuflagem',
      'dr-marcio-irber',
      'ecap-jr',
    ],
    faqIndices: [1, 6, 7, 4, 5],
    defaultPackage: 'LP Express 7 Dias (Next.js) - R$ 790',
    whatsappMessage:
      'Olá, PageMaster! Vi a página de Landing Page no site (R$ 490 em HTML ou R$ 790 em Next.js), já entendi o prazo e o pagamento sem mensalidade, e quero verificar vaga para fechar meu projeto.',
    whatsappChoices: [
      {
        id: 'lp-essencial',
        title: 'LP Essencial (HTML puro)',
        price: 'R$ 490',
        summary:
          'Até 4 seções, entrega em até 5 dias úteis. Você envia os textos e fotos e eu monto e publico.',
        message:
          'Olá, PageMaster! Escolhi a *LP Essencial (HTML puro) - R$ 490* (até 5 dias úteis, pagamento único sem mensalidade). Quero verificar disponibilidade de vaga para começar.',
      },
      {
        id: 'lp-express',
        title: 'LP Express 7 Dias (Next.js)',
        price: 'R$ 790',
        summary:
          'Briefing por áudio de 10 min, textos inclusos, Pixel Meta + GTM e 1º ano de domínio .com.br.',
        message:
          'Olá, PageMaster! Escolhi a *LP Express 7 Dias (Next.js) - R$ 790* (textos por áudio de 10 min, Pixel + GTM e 1º ano de domínio .com.br). Quero verificar vaga para fechar.',
      },
    ],
  },
  {
    id: 'filtro',
    href: '/filtro-whatsapp',
    shortLabel: 'Filtro WhatsApp',
    priceHint: 'R$ 690 ou R$ 990',
    shortDesc:
      'Landing page completa + filtro inteligente ao clicar em contato (serviço, valor e prazo).',
    icon: 'chat-round-dots-linear',
    pill: 'Filtro WhatsApp · R$ 690 Base ou R$ 990 Pro · LP Completa + Triagem',
    lead: 'Landing page completa em Next.js onde o visitante vê todas as informações do seu serviço. Ao clicar em entrar em contato, abre o filtro perguntando o que ele quer, mostrando valor e prazo antes de abrir seu WhatsApp.',
    pricingTitle: 'Landing Page completa com filtro inteligente no botão de contato.',
    pricingSummary:
      'Mostrando o PageMaster Filtro WhatsApp (Base R$ 690 e Pro R$ 990) e a LP Express para comparação direta.',
    portfolioSummary:
      'Projetos de captação pelo WhatsApp que já rodam no celular. Teste a velocidade abrindo qualquer um abaixo.',
    packageIds: ['filtro-whatsapp', 'lp-express'],
    projectIds: [
      'instituto-ferreira-filippo',
      'cris-teixeira-camuflagem',
      'dr-marcio-irber',
    ],
    faqIndices: [0, 7, 3, 4, 5],
    defaultPackage: 'Filtro WhatsApp Base (LP + Triagem) - R$ 690',
    whatsappMessage:
      'Olá, PageMaster! Vi o PageMaster Filtro WhatsApp no site (R$ 690 Base / R$ 990 Pro com Mini Painel e Placar), já entendi como funciona a landing page completa com filtro no contato e quero montar o meu.',
    whatsappChoices: [
      {
        id: 'filtro-base',
        title: 'Filtro WhatsApp Base (LP Completa + Triagem)',
        price: 'R$ 690',
        summary:
          'Landing page completa em Next.js + filtro no contato (serviço, valor e prazo), Pixel Meta + GTM e 1º ano .com.br.',
        message:
          'Olá, PageMaster! Escolhi o *Filtro WhatsApp Base (Landing Page Completa + Triagem) - R$ 690* (pagamento único sem mensalidade). Quero verificar disponibilidade para começar.',
      },
      {
        id: 'filtro-pro',
        title: 'Filtro WhatsApp Pro (Mini Painel + Placar)',
        price: 'R$ 990',
        summary:
          'Tudo da versão Base + Mini Painel para trocar ofertas pelo celular e placar de conversão ao vivo.',
        message:
          'Olá, PageMaster! Escolhi o *Filtro WhatsApp Pro (Com Mini Painel + Placar de Conversão) - R$ 990*. Quero verificar vaga para fechar o projeto.',
      },
    ],
  },
  {
    id: 'loja',
    href: '/loja-online',
    shortLabel: 'Loja Online / Catálogo',
    priceHint: 'R$ 950 ou R$ 1.300',
    shortDesc:
      'Painel próprio para cadastrar produtos. Pedidos no WhatsApp (R$ 950) ou PIX e cartão no site (R$ 1.300).',
    icon: 'shop-2-linear',
    pill: 'Loja Online · R$ 950 no WhatsApp ou R$ 1.300 com PIX e cartão',
    lead: 'Catálogo com painel admin para você cadastrar, alterar preços e pausar produtos sozinho. Receba pedidos prontos no WhatsApp (R$ 950) ou venda com PIX e cartão direto no site (R$ 1.300), sem comissão.',
    pricingTitle: 'Loja online com painel próprio e zero comissão por venda.',
    pricingSummary:
      'Mostrando apenas o pacote de Loja Catálogo / Online (R$ 950 no WhatsApp ou R$ 1.300 com pagamento direto no site).',
    portfolioSummary:
      'Lojas online e catálogos reais feitos para vender pelo celular. Clique para navegar nos projetos publicados.',
    packageIds: ['loja-online'],
    projectIds: ['ninno-mercado', 'casa-pronta-udi'],
    faqIndices: [2, 3, 4, 5],
    defaultPackage: 'Loja Catálogo (Painel Admin + WhatsApp) - R$ 950',
    whatsappMessage:
      'Olá, PageMaster! Vi a Loja Online / Catálogo com painel admin no site (R$ 950 no WhatsApp ou R$ 1.300 com PIX e cartão), já entendi que não tem mensalidade nem comissão e quero ver vaga para começar.',
    whatsappChoices: [
      {
        id: 'loja-catalogo',
        title: 'Loja Catálogo (Pedidos no WhatsApp)',
        price: 'R$ 950',
        summary:
          'Painel admin para cadastrar, editar e pausar produtos. O cliente monta o carrinho e envia no WhatsApp.',
        message:
          'Olá, PageMaster! Escolhi a *Loja Catálogo (Painel Admin + Pedidos no WhatsApp) - R$ 950* (pagamento único, sem comissão). Quero verificar vaga para começar.',
      },
      {
        id: 'loja-checkout',
        title: 'Loja Online (PIX e Cartão direto no site)',
        price: 'R$ 1.300',
        summary:
          'Painel admin completo + checkout configurado para receber PIX e cartão direto no site.',
        message:
          'Olá, PageMaster! Escolhi a *Loja Online com Pagamento Direto no Site (PIX e Cartão + Painel Admin) - R$ 1.300*. Quero verificar vaga para fechar.',
      },
    ],
  },
  {
    id: 'institucional',
    href: '/site-sistema',
    shortLabel: 'Site ou Sistema Web',
    priceHint: 'R$ 1.190',
    shortDesc:
      'Site institucional de até 5 páginas, agendamento 24h ou cardápio digital em Next.js.',
    icon: 'server-square-linear',
    pill: 'Site Institucional ou Sistema Web · R$ 1.190 · até 10 dias úteis',
    lead: 'Site institucional em Next.js com até 5 páginas ou sistema web sob medida (agendamento 24h ou cardápio digital), com SEO local e hospedagem gratuita no Netlify ou Cloudflare na sua conta.',
    pricingTitle: 'Site institucional ou sistema web sob medida por valor fixo.',
    pricingSummary:
      'Mostrando apenas o pacote Institucional ou Sistema Web (R$ 1.190, pagamento único, sem mensalidade obrigatória).',
    portfolioSummary:
      'Sites institucionais e cardápios online publicados para empresas, arquitetura e gastronomia.',
    packageIds: ['institucional-sistema'],
    projectIds: ['ecossistema-isablack', 'carlos-alberto-arquitetura', 'cr-buffet'],
    faqIndices: [1, 3, 4, 5, 6],
    defaultPackage: 'Institucional ou Sistema Web - R$ 1.190',
    whatsappMessage:
      'Olá, PageMaster! Vi o pacote Site Institucional ou Sistema Web (R$ 1.190) no site, já entendi o prazo e o pagamento único, e quero conversar para fechar o meu projeto.',
    whatsappChoices: [
      {
        id: 'site-institucional',
        title: 'Site Institucional (até 5 páginas)',
        price: 'R$ 1.190',
        summary:
          'Next.js sob medida com SEO local, textos por áudio de 10 min e entrega em até 10 dias úteis.',
        message:
          'Olá, PageMaster! Escolhi o *Site Institucional (até 5 páginas em Next.js) - R$ 1.190*. Quero verificar disponibilidade de vaga para começar.',
      },
      {
        id: 'sistema-web',
        title: 'Sistema Web (Agendamento 24h ou Cardápio)',
        price: 'R$ 1.190',
        summary:
          'Agendamento por horário ou cardápio digital com pedido no WhatsApp, sem comissão nem mensalidade.',
        message:
          'Olá, PageMaster! Escolhi o *Sistema Web (Agendamento 24h ou Cardápio Digital) - R$ 1.190*. Quero verificar vaga para montar o meu.',
      },
    ],
  },
];

export function getProductFocusById(id) {
  return productFocusOptions.find((item) => item.id === id) || null;
}
