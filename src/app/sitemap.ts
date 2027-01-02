import type { MetadataRoute } from 'next'
import { INDUSTRIES } from '@/lib/industries'
import { RECEPTIONISTS } from '@/lib/receptionists'
import { posts } from './blog/data/posts'
import { TRADE_PAGES } from '@/lib/trade-pages'

const BASE = 'https://talkmate.com.au'

// Lists every public page so Google can find and refresh them.
// Industry, receptionist and blog pages are read from their data files,
// so new ones appear here automatically.
export default function sitemap(): MetadataRoute.Sitemap {
  const main: Array<[string, number]> = [
    ['/', 1],
    ['/trial', 0.9],
    ['/pricing', 0.9],
    ['/how-it-works', 0.8],
    ['/features', 0.8],
    ['/industries', 0.7],
    ['/faq', 0.7],
    ['/about', 0.6],
    ['/partners', 0.5],
    ['/blog', 0.6],
    ['/status', 0.3],
    ['/sla', 0.2],
    ['/terms', 0.2],
    ['/privacy', 0.2],
  ]
  return [
    ...main.map(([path, priority]) => ({ url: `${BASE}${path}`, priority })),
    ...TRADE_PAGES.map(t => ({ url: `${BASE}/ai-receptionist/${t.slug}`, priority: 0.8 })),
    ...INDUSTRIES.map(i => ({ url: `${BASE}/industries/${i.slug}`, priority: 0.7 })),
    ...RECEPTIONISTS.map(r => ({ url: `${BASE}/receptionist/${r.slug}`, priority: 0.4 })),
    ...posts.map(p => ({ url: `${BASE}/blog/${p.slug}`, priority: 0.5 })),
  ]
}
