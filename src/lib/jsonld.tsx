// Structured data (schema.org JSON-LD) so Google, Bing and AI search tools can
// read who we are, what we sell and our answers to common questions.
// Only facts that are true today go in here. Never add ratings or reviews
// until they are real and can be shown on the page.

const BASE = 'https://talkmate.com.au'

export const ORG_ID = `${BASE}/#organization`

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here except for a closing script tag, which we escape.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'TalkMate',
    url: BASE,
    logo: `${BASE}/app-icon.png`,
    description:
      'TalkMate is an Australian AI receptionist for tradies and small businesses. It answers every call 24/7 in your business name, takes the details, books the job and sends you a summary.',
    areaServed: { '@type': 'Country', name: 'Australia' },
    address: { '@type': 'PostalAddress', addressLocality: 'Gold Coast', addressRegion: 'QLD', addressCountry: 'AU' },
    email: 'hello@talkmate.com.au',
  }
}

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE}/#website`,
    url: BASE,
    name: 'TalkMate',
    inLanguage: 'en-AU',
    publisher: { '@id': ORG_ID },
  }
}

// The product itself. Price matches src/lib/pricing (GST inclusive).
export function serviceLd(opts: { name?: string; audience?: string; url?: string } = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name ?? 'TalkMate AI receptionist',
    serviceType: 'AI receptionist and phone answering service',
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'Australia' },
    ...(opts.audience ? { audience: { '@type': 'BusinessAudience', audienceType: opts.audience } } : {}),
    ...(opts.url ? { url: opts.url } : {}),
    offers: {
      '@type': 'Offer',
      price: '297',
      priceCurrency: 'AUD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '297',
        priceCurrency: 'AUD',
        unitText: 'MONTH',
        valueAddedTaxIncluded: true,
      },
      url: `${BASE}/pricing`,
    },
  }
}

export function faqLd(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${BASE}${it.path}`,
    })),
  }
}

export function blogPostingLd(p: { slug: string; title: string; excerpt: string; publishedAt: string; author: string; imageUrl?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.excerpt,
    datePublished: p.publishedAt,
    author: { '@type': 'Organization', name: p.author, url: BASE },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: `${BASE}/blog/${p.slug}`,
    ...(p.imageUrl ? { image: p.imageUrl } : {}),
  }
}
