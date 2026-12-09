import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/manrope';
import '@fontsource-variable/jetbrains-mono';
import Script from 'next/script';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import './globals.css';

export const metadata = {
  title: 'PageMaster | Sites, Landing Pages e Lojas Online sem Mensalidade',
  description:
    'Landing pages a partir de R$ 490, loja catálogo com painel admin por R$ 950 (ou R$ 1.300 com pagamento no site) e sites em Next.js no Netlify ou Cloudflare.',
  icons: {
    icon: '/favicon.png',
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
    title: 'PageMaster | Sites, Landing Pages e Lojas Online sem Mensalidade',
    description:
      'Sites, landing pages e lojas online em HTML ou Next.js, sem mensalidade obrigatória. Simule o orçamento online ou fale no WhatsApp.',
    images: [
      {
        url: 'https://pagemaster26.com.br/assets/hero-stage.jpg',
      },
    ],
    url: 'https://pagemaster26.com.br/',
    siteName: 'PageMaster',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PageMaster | Sites, Landing Pages e Lojas Online sem Mensalidade',
    description:
      'Sites, landing pages e lojas online em HTML ou Next.js, sem mensalidade obrigatória. Simule o orçamento online ou fale no WhatsApp.',
    images: ['https://pagemaster26.com.br/assets/hero-stage.jpg'],
  },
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
                  logo: 'https://pagemaster26.com.br/assets/logo.png',
                  image: 'https://pagemaster26.com.br/assets/hero-stage.jpg',
                  description:
                    'Desenvolvimento de sites profissionais, landing pages de alta conversão e sistemas web sob medida em Uberlândia.',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Uberlândia',
                    addressRegion: 'MG',
                    addressCountry: 'BR',
                  },
                  contactPoint: {
                    '@type': 'ContactPoint',
                    telephone: '+55-34-99778-403',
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
                    'Engenharia Digital — Criação de Sites, Landing Pages e Lojas Online',
                  publisher: {
                    '@id': 'https://pagemaster26.com.br/#organization',
                  },
                },
                {
                  '@type': 'Service',
                  name: 'Criação de Sites e Desenvolvimento de Sistemas Web',
                  provider: {
                    '@id': 'https://pagemaster26.com.br/#organization',
                  },
                  areaServed: {
                    '@type': 'AdministrativeArea',
                    name: 'Uberlândia',
                  },
                  hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: 'Serviços de Desenvolvimento Web',
                    itemListElement: [
                      {
                        '@type': 'Offer',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'Criação de Sites Institucionais',
                          description:
                            'Desenvolvimento de sites modernos e responsivos para empresas e profissionais liberais.',
                        },
                      },
                      {
                        '@type': 'Offer',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'Desenvolvimento de Landing Pages de Alta Conversão',
                          description:
                            'Criação de landing pages otimizadas para anúncios no Google Ads e Meta Ads.',
                        },
                      },
                      {
                        '@type': 'Offer',
                        itemOffered: {
                          '@type': 'Service',
                          name: 'Desenvolvimento de Sistemas Web Personalizados',
                          description:
                            'Criação de sistemas web sob medida, incluindo lojas online, agendamento e cardápios digitais.',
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
