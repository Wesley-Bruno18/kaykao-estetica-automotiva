import type { Plugin } from 'vite'
import { business } from '../src/data/business.ts'

const escape = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

export function seoPlugin(env: Record<string, string>): Plugin {
  const siteUrl = env.VITE_SITE_URL?.trim().replace(/\/$/, '') || ''
  if (siteUrl && !/^https:\/\/[^/?#]+$/.test(siteUrl))
    throw new Error(
      'VITE_SITE_URL deve ser uma origem HTTPS, sem caminho, parâmetros ou fragmentos.',
    )
  const ready = env.VITE_PUBLISH_READY === 'true' && !!siteUrl
  const title = `${business.fullName} | Kaykão Polimentos em Santa Cruz, RJ`
  const description =
    'Kaykão Polimentos e Estética Automotiva em Santa Cruz, RJ: polimento, lavagem e higienização para carros e motos. Agende pelo WhatsApp.'
  const robots = ready
    ? `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n'
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${siteUrl ? `\n  <url><loc>${escape(siteUrl)}/</loc></url>\n` : '\n  <!-- Configure VITE_SITE_URL para gerar a URL definitiva. -->\n'}</urlset>\n`
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AutomotiveBusiness',
    name: business.fullName,
    alternateName: 'Kaykão Polimentos',
    telephone: `+${business.whatsapp}`,
    ...(siteUrl && { url: `${siteUrl}/`, image: `${siteUrl}/images/og-kaykao.jpg` }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    areaServed: 'Santa Cruz, Rio de Janeiro',
    openingHoursSpecification: Object.entries(business.hours).flatMap(([day, hours]) =>
      hours
        ? [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: `https://schema.org/${dayNames[Number(day)]}`,
              opens: hours.open,
              closes: hours.close,
            },
          ]
        : [],
    ),
    ...(business.instagramUrl && { sameAs: [business.instagramUrl] }),
    // Não adicionar aggregateRating: os números ainda não foram confirmados.
  }
  return {
    name: 'kaykao-seo',
    transformIndexHtml(html) {
      return html
        .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
        .replace(
          '<!-- SEO_METADATA -->',
          [
            `<meta name="robots" content="${ready ? 'index, follow' : 'noindex, nofollow'}" />`,
            '<meta name="geo.region" content="BR-RJ" />',
            '<meta name="geo.placename" content="Santa Cruz, Rio de Janeiro" />',
            '<meta property="og:type" content="website" />',
            '<meta property="og:locale" content="pt_BR" />',
            `<meta property="og:site_name" content="${escape(business.fullName)}" />`,
            `<meta property="og:title" content="${escape(title)}" />`,
            `<meta property="og:description" content="${escape(description)}" />`,
            '<meta name="twitter:card" content="summary_large_image" />',
            ...(siteUrl
              ? [
                  `<link rel="canonical" href="${escape(siteUrl)}/" />`,
                  `<meta property="og:url" content="${escape(siteUrl)}/" />`,
                  `<meta property="og:image" content="${escape(siteUrl)}/images/og-kaykao.jpg" />`,
                  '<meta property="og:image:width" content="1200" />',
                  '<meta property="og:image:height" content="630" />',
                  '<meta property="og:image:alt" content="Integrantes da Kaykão com Ao Raboni em frente a um carro vermelho" />',
                ]
              : []),
            `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
          ].join('\n    '),
        )
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url !== '/robots.txt' && req.url !== '/sitemap.xml') return next()
        res.setHeader('Content-Type', req.url === '/robots.txt' ? 'text/plain' : 'application/xml')
        res.end(req.url === '/robots.txt' ? robots : sitemap)
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    },
  }
}
