import type { Metadata } from 'next'

// Per-page title, description and share card. Next merges metadata shallowly,
// so openGraph and twitter are rebuilt in full here (otherwise a page that sets
// its own openGraph title would lose the site's share image).
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `https://talkmate.com.au${path}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'TalkMate',
      locale: 'en_AU',
      type: 'website',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: "TalkMate, Australia's AI Receptionist" }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  }
}
