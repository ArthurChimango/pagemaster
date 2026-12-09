import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/manrope';
import '@fontsource-variable/jetbrains-mono';
import Script from 'next/script';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import './globals.css';

export const metadata = {
  title:
    'PageMaster | Sistemas Web, Landing Pages e Lojas Online',
  description:
    'Sistemas web sob medida, landing pages a partir de R$ 490 e lojas com painel próprio por R$ 950 (ou R$ 1.300 com PIX e cartão). Em HTML ou Next.js, sem mensalidade.',
  icons: {
    icon: [
      {
        url: '/assets/logos/logo_pagemaster-brand_mark-cobalt_20261209.svg',
        type: 'image/svg+xml',
      },
      { url: '/favicon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://pagemaster26.com.br/',
  },
  openGraph: {
    type: 'website',
    title:
      'PageMaster | Sistemas Web, Landing Pages e Lojas Online',
    description:
      'Sistemas web, lojas online e landing pages em HTML ou Next.js, sem mensalidade obrigatória. Simule o orçamento ou chame no WhatsApp (34) 99977-8403.',
    images: [
      {
        url: 'https://pagemaster26.com.br/assets/hero-stage.jpg',
        width: 1344,
        height: 756,
        alt: 'Painéis de vidro escuro com luz azul da identidade visual da PageMaster',
      },
    ],
    url: 'https://pagemaster26.com.br/',
    siteName: 'PageMaster',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'PageMaster | Sistemas Web, Landing Pages e Lojas Online',
    description:
      'Sistemas web, landing pages e lojas online em HTML ou Next.js, sem mensalidade obrigatória. Simule o orçamento ou fale no WhatsApp.',
    images: ['https://pagemaster26.com.br/assets/hero-stage.jpg'],
  },
};

export const viewport = {
  themeColor: '#070B12',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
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
                  '@type': 'LocalBusiness',
                  '@id': 'https://pagemaster26.com.br/#organization',
                  name: 'PageMaster',
                  url: 'https://pagemaster26.com.br/',
                  logo: 'https://pagemaster26.com.br/assets/logos/logo_pagemaster-brand_mark-cobalt_20261209.svg',
                  image: 'https://pagemaster26.com.br/assets/hero-stage.jpg',
                  description:
                    'Desenvolvimento de sistemas web, landing pages e lojas online em HTML ou Next.js, atendendo Uberlândia e todo o Brasil.',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Uberlândia',
                    addressRegion: 'MG',
                    addressCountry: 'BR',
                  },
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
