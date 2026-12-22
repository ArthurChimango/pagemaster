import { Sora } from 'next/font/google';
import '@fontsource-variable/manrope';
import '@fontsource-variable/jetbrains-mono';
import Script from 'next/script';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-sora',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://pagemaster26.com.br'),
  title: {
    default:
      'PageMaster | Criação e Desenvolvimento de Sites em Uberlândia e Brasil',
    template: '%s | PageMaster Sites',
  },
  description:
    'Criação e desenvolvimento de sites profissionais em Uberlândia (MG) e para todo o Brasil. Landing pages a partir de R$ 490, lojas online com painel próprio (R$ 950) e sistemas web em Next.js sem mensalidade.',
  keywords: [
    'PageMaster',
    'PageMaster sites',
    'criação de sites Uberlândia',
    'desenvolvimento de sites Uberlândia',
    'criação de sites Brasil',
    'desenvolvimento de sites profissionais',
    'fazer site profissional',
    'landing page para anúncios',
    'loja online sem mensalidade',
    'cardápio digital sem comissão',
    'desenvolvedor web Uberlândia',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://pagemaster26.com.br/',
  },
  openGraph: {
    type: 'website',
    title:
      'PageMaster | Criação e Desenvolvimento de Sites em Uberlândia e Brasil',
    description:
      'Criação de sites profissionais, landing pages, lojas online e sistemas web em HTML ou Next.js, sem mensalidade obrigatória. Atendimento em Uberlândia (MG) e todo o Brasil.',
    images: [
      {
        url: 'https://pagemaster26.com.br/assets/hero-stage.jpg',
        width: 1344,
        height: 756,
        alt: 'PageMaster — Criação e Desenvolvimento de Sites em Uberlândia e Brasil',
      },
    ],
    url: 'https://pagemaster26.com.br/',
    siteName: 'PageMaster Sites',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'PageMaster | Criação e Desenvolvimento de Sites em Uberlândia e Brasil',
    description:
      'Landing pages a partir de R$ 490, lojas online sem mensalidade e sistemas web sob medida. Uberlândia (MG) e todo o Brasil.',
    images: ['https://pagemaster26.com.br/assets/hero-stage.jpg'],
  },
};

export const viewport = {
  themeColor: '#F8FAFD',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${sora.variable} h-full antialiased`}>
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function (w, d, s, l, i) {
              w[l] = w[l] || []; w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' }); var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : ''; j.async = true; j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f);
          })(window, document, 'script', 'dataLayer', 'GTM-NHWXXG3J');`}
        </Script>

        {/* Alyx Analytics Script */}
        <Script
          src="/assets/js/analytics.js"
          data-site-id="CiQ6bywsokk6bad89Um4"
          strategy="afterInteractive"
        />

        {/* Dados Estruturados JSON-LD (SEO Local e Serviços) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': ['LocalBusiness', 'ProfessionalService'],
                  '@id': 'https://pagemaster26.com.br/#organization',
                  name: 'PageMaster',
                  alternateName: ['PageMaster Sites', 'PageMaster Web'],
                  url: 'https://pagemaster26.com.br/',
                  logo: 'https://pagemaster26.com.br/favicon.png',
                  image: 'https://pagemaster26.com.br/assets/hero-stage.jpg',
                  priceRange: 'R$ 490 - R$ 1.300',
                  sameAs: ['https://www.instagram.com/pagemaster26/'],
                  description:
                    'Estúdio de criação e desenvolvimento de sites profissionais, landing pages, lojas online e sistemas web em Uberlândia (MG), atendendo empresas em todo o Brasil.',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Uberlândia',
                    addressRegion: 'MG',
                    addressCountry: 'BR',
                  },
                  geo: {
                    '@type': 'GeoCoordinates',
                    latitude: -18.9186,
                    longitude: -48.2772,
                  },
                  areaServed: [
                    {
                      '@type': 'City',
                      name: 'Uberlândia',
                    },
                    {
                      '@type': 'AdministrativeArea',
                      name: 'Minas Gerais',
                    },
                    {
                      '@type': 'Country',
                      name: 'Brasil',
                    },
                  ],
                  contactPoint: {
                    '@type': 'ContactPoint',
                    telephone: '+55-34-99977-8403',
                    contactType: 'sales',
                    areaServed: 'BR',
                    availableLanguage: 'Portuguese',
                  },
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://pagemaster26.com.br/#website',
                  url: 'https://pagemaster26.com.br/',
                  name: 'PageMaster',
                  description:
                    'Desenvolvimento de sistemas web, landing pages e lojas online pela PageMaster.',
                  publisher: {
                    '@id': 'https://pagemaster26.com.br/#organization',
                  },
                },
                {
                  '@type': 'Service',
                  name: 'Desenvolvimento de Sistemas Web, Landing Pages e Lojas Online',
                  provider: {
                    '@id': 'https://pagemaster26.com.br/#organization',
                  },
                  areaServed: {
                    '@type': 'Country',
                    name: 'Brasil',
                  },
                  hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: 'Pacotes de sites e sistemas PageMaster',
                    itemListElement: [
                      {
                        '@type': 'Offer',
                        priceCurrency: 'BRL',
                        price: '490',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'LP Essencial (HTML)',
                          description:
                            'Landing page em HTML puro com até 4 seções e hospedagem gratuita no Netlify ou Cloudflare.',
                        },
                      },
                      {
                        '@type': 'Offer',
                        priceCurrency: 'BRL',
                        price: '790',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'LP Express 7 Dias (Next.js)',
                          description:
                            'Landing page em Next.js com briefing por áudio, Pixel Meta, GTM e 1º ano de domínio .com.br.',
                        },
                      },
                      {
                        '@type': 'Offer',
                        priceCurrency: 'BRL',
                        price: '950',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'Loja Catálogo / Online',
                          description:
                            'Loja com painel para gerenciar produtos e pedidos no WhatsApp (R$ 950) ou checkout com PIX e cartão (R$ 1.300).',
                        },
                      },
                      {
                        '@type': 'Offer',
                        priceCurrency: 'BRL',
                        price: '1190',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'Institucional ou Sistema Web (Next.js)',
                          description:
                            'Site institucional até 5 páginas ou sistema web com cardápio digital ou agendamento online 24h.',
                        },
                      },
                    ],
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NHWXXG3J"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
