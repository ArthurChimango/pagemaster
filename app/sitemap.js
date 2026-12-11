export const dynamic = 'force-static';

export default function sitemap() {
  const baseUrl = 'https://pagemaster26.com.br';
  const lastModified = new Date('2026-12-09T00:00:00.000Z');

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/comecar/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/portfolio/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/monte-seu-site/index.html`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];
}
