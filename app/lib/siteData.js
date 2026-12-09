export const WHATSAPP_NUMBER = '553499778403';

export const WHATSAPP_DISPLAY = '(34) 9977-8403';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl(
  'Olá, PageMaster! Vim pelo site e quero conversar sobre um projeto.'
);

export const SIMULATOR_URL = '/monte-seu-site/index.html';

export const INSTAGRAM_URL = 'https://www.instagram.com/pagemaster26/';

export const heroSpecs = [
  { label: 'Investimento inicial', value: 'A partir de R$ 490' },
  { label: 'Prazo médio', value: '5 a 7 dias úteis' },
  { label: 'Modelo', value: 'Sem mensalidade' },
  { label: 'Agenda direta', value: 'Máx. 6 vagas/mês' },
];

export const packages = [
  {
    id: 'lp-essencial',
    tag: 'HTML puro · até 5 dias úteis',
    name: 'LP Essencial (HTML)',
    price: 'R$ 490',
    billing: 'Pagamento único (50/50 ou integral). Sem mensalidade.',
    description:
      'A opção mais acessível para colocar uma oferta direta no ar com carregamento leve no celular.',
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
    id: 'lp-express',
    tag: 'Mais escolhido · Next.js · 6 vagas/mês',
    name: 'LP Express 7 Dias (Next.js)',
    price: 'R$ 790',
    billing: 'Pagamento único (50/50 ou integral). Sem mensalidade.',
    description:
      'Feita em Next.js para quem anuncia no Google ou Meta Ads e prefere mandar um áudio em vez de escrever os textos.',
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
    id: 'loja-online',
    tag: 'Loja Online · Painel Admin',
    name: 'Loja Catálogo / Online',
    price: 'R$ 950',
    billing: 'Modelo base (WhatsApp). Com pagamento direto no site: R$ 1.300.',
    description:
      'Loja com todos os seus produtos e painel administrativo próprio. Venda pelo WhatsApp sem comissão ou com pagamento online.',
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
    id: 'institucional-sistema',
    tag: 'Site Completo ou Sistema · Next.js',
    name: 'Institucional ou Sistema Web',
    price: 'R$ 1.190',
    billing: 'Pagamento único (50/50 ou integral). Sem comissão.',
    description:
      'Site institucional com até 5 páginas ou página com cardápio digital ou agendamento online em Next.js.',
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

export const steps = [
  {
    number: '01',
    timing: 'Dia 1 · 10 min no WhatsApp',
    title: 'Você conta o que vende em um áudio de 10 minutos',
    description:
      'Sem formulários longos. Você explica seu negócio no WhatsApp, escolhe o pacote e eu cuido da estrutura, da copy e do visual.',
  },
  {
    number: '02',
    timing: 'Dia 2 a 4 · Revisão visual',
    title: 'Você aprova a prévia e escolhe como pagar',
    description:
      'Eu monto a prévia do projeto para você revisar. Você escolhe pagar 50% após aprovar o visual e 50% na entrega, ou fazer o pagamento integral.',
  },
  {
    number: '03',
    timing: 'Dia 5 a 7 · Publicação no ar',
    title: 'Site publicado no Netlify ou Cloudflare em 5 a 7 dias úteis',
    description:
      'Eu configuro o domínio .com.br, a hospedagem na sua conta e os testes no celular. Seu site entra no ar pronto para receber contatos.',
  },
];

export const guarantees = [
  {
    icon: 'wallet',
    tag: 'Pagamento flexível',
    title: '50/50 após prévia ou integral',
    description:
      'Você decide: paga metade só depois de aprovar o visual e o restante na entrega, ou quita de uma vez.',
  },
  {
    icon: 'document',
    tag: 'Formalização opcional',
    title: 'Contrato e Nota Fiscal se precisar',
    description:
      'Faço contrato de prestação de serviços e emito Nota Fiscal sempre que você ou sua empresa precisarem.',
  },
  {
    icon: 'shield',
    tag: 'Domínio e hospedagem seus',
    title: 'Netlify ou Cloudflare no seu nome',
    description:
      'O domínio .com.br fica no seu CPF/CNPJ e a hospedagem na sua conta. A estrutura do código é propriedade intelectual da PageMaster, licenciada para uso do seu negócio em contrato.',
  },
  {
    icon: 'clock',
    tag: 'Sem mensalidade obrigatória',
    title: 'Regras claras após 30 dias',
    description:
      'Você tem 30 dias de suporte inclusos (e painel admin nas lojas). Depois disso, ajustes avulsos custam R$ 149 ou R$ 199/mês no plano opcional.',
  },
];

/**
 * Verified live client portfolio projects.
 * Image provenance: pre-existing project showcase media stored under /public/assets/images/.
 */
export const projects = [
  {
    id: 'instituto-ferreira-filippo',
    title: 'Instituto Ferreira Filippo',
    category: 'landing',
    categoryLabel: 'Landing page',
    segment: 'Saúde & Terapia',
    description:
      'Landing page de alto padrão com páginas complementares para psicoterapia, constelação e mentorias.',
    image: '/assets/images/instituto-ferreira-filippo.webp',
    alt: 'Ambiente acolhedor de consultório do Instituto Ferreira Filippo',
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
    segment: 'Arquitetura, Mídia & Ensino',
    description:
      'Arquitetura, mídia, conteúdo e ensino reunidos em um único endereço digital.',
    image: '/assets/images/isablack.jpg',
    alt: 'Espaço arquitetônico contemporâneo do Ecossistema IsaBlack',
    href: 'https://www.isablack.com.br/',
    domain: 'isablack.com.br',
    featured: true,
    focalPosition: 'center 50%',
  },
  {
    id: 'dr-marcio-irber',
    title: 'Dr. Marcio Irber',
    category: 'saude',
    categoryLabel: 'Landing page médica',
    segment: 'Medicina',
    description:
      'Apresentação médica, serviços e agendamento direto pelo celular.',
    image: '/assets/images/dr-marcio-irber.jpg',
    alt: 'Recepção de clínica médica para o projeto Dr. Marcio Irber',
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
    segment: 'Arquitetura Residencial',
    description:
      'Portfólio de arquitetura com foco nas fotos dos projetos e contato rápido.',
    image: '/assets/images/carlos-alberto.jpg',
    alt: 'Fachada de residência projetada por Carlos Alberto Arquitetura',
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
    segment: 'Gastronomia & Eventos',
    description:
      'Apresentação do buffet integrada a um cardápio online fácil de consultar.',
    image: '/assets/images/cr-buffet.jpg',
    alt: 'Mesa gastronômica apresentada no site do CR Buffet',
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
    segment: 'Empresa Júnior',
    description:
      'Página institucional para apresentar serviços e equipe da empresa júnior.',
    image: '/assets/images/ecap-jr.jpg',
    alt: 'Equipe trabalhando em notebooks no projeto institucional Ecap Jr',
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
    segment: 'Móveis Planejados',
    description:
      'Catálogo digital de móveis planejados feito para gerar pedidos de orçamento.',
    image: '/assets/images/casa-pronta-udi.jpg',
    alt: 'Sala planejada em destaque no catálogo Casa Pronta Udi',
    href: 'https://casaprontaudia.com.br/',
    domain: 'casaprontaudia.com.br',
    featured: false,
    focalPosition: 'center 55%',
  },
];

export const portfolioCategories = [
  { key: 'all', label: 'Todos os projetos' },
  { key: 'landing', label: 'Landing pages' },
  { key: 'b2b', label: 'B2B & Arquitetura' },
  { key: 'saude', label: 'Saúde' },
  { key: 'gastronomia', label: 'Gastronomia' },
  { key: 'varejo', label: 'Varejo & Catálogos' },
];

export const faqs = [
  {
    question: 'Qual a diferença entre HTML puro (R$ 490) e Next.js (R$ 790+)?',
    answer:
      'O HTML puro custa menos e resolve bem uma landing page simples de uma única oferta. O Next.js é uma base moderna que facilita SEO técnico, otimização de carregamento e crescimento futuro para várias páginas, loja ou sistemas sem precisar refazer o projeto.',
  },
  {
    question:
      'Como funciona a Loja Catálogo (R$ 950) e a Loja com Pagamento no Site (R$ 1.300)?',
    answer:
      'Nos dois modelos você recebe a loja com todos os seus produtos e um painel administrativo para cadastrar e editar itens sozinho. No modelo base (R$ 950), o carrinho envia o pedido pronto no seu WhatsApp. Se você quiser receber PIX e cartão direto no site, eu configuro o checkout online e tudo sai por R$ 1.300.',
  },
  {
    question: 'E depois dos 30 dias de suporte? Como faço alterações?',
    answer:
      'Nas lojas e sistemas com painel administrativo, você atualiza produtos e preços sozinho. Quando precisar de mudanças técnicas na página após os 30 dias, você pode contratar uma rodada avulsa por R$ 149 ou optar pelo plano de manutenção mensal de R$ 199 (sem fidelidade).',
  },
  {
    question: 'O domínio, a hospedagem e o código ficam no meu nome?',
    answer:
      'O domínio .com.br (Registro.br) e a hospedagem (Netlify ou Cloudflare) ficam no seu nome e CPF/CNPJ. O código-fonte e a estrutura técnica pertencem legalmente à PageMaster e são licenciados para uso exclusivo da sua empresa conforme contrato. Alterações no código devem ser feitas pela PageMaster ou com autorização prévia.',
  },
  {
    question: 'Você emite Nota Fiscal e faz contrato? Como funciona o pagamento?',
    answer:
      'Sim. Contrato de prestação de serviços e Nota Fiscal são opcionais e emitidos sempre que você precisar. No pagamento, você escolhe entre 50% após aprovar a prévia visual e 50% na entrega, ou pagamento integral.',
  },
  {
    question: 'Quem escreve os textos da página?',
    answer:
      'Na LP Express (R$ 790) e no pacote Institucional ou Sistema (R$ 1.190), eu escrevo os textos a partir de um áudio de 10 minutos que você envia no WhatsApp. Na LP Essencial em HTML (R$ 490), você envia os textos base e fotos e eu monto a página.',
  },
  {
    question: 'Por que fazer uma landing page se eu já uso Linktree ou Wix?',
    answer:
      'Quem anuncia no Google ou Meta Ads perde cliques quando a página demora para abrir no 4G. Uma página em HTML limpo ou Next.js hospedada no Netlify ou Cloudflare abre rápido, passa mais confiança e já sai com Pixel Meta e Google Tag Manager configurados para medir seus contatos.',
  },
];

export const packageSelectOptions = [
  'LP Essencial (HTML) - R$ 490',
  'LP Express 7 Dias (Next.js) - R$ 790',
  'Loja Catálogo (Painel Admin + WhatsApp) - R$ 950',
  'Loja Online (Pagamento Direto no Site) - R$ 1.300',
  'Institucional ou Sistema Web - R$ 1.190',
  'Projeto Personalizado - Sob análise',
];

export const acquisitionOptions = [
  'Já rodo anúncios (Meta/Google Ads)',
  'Vou começar a anunciar agora',
  'Capto pelo Instagram / WhatsApp orgânico',
  'Indicação / Google local',
];
