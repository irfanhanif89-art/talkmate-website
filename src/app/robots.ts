import type { MetadataRoute } from 'next'

// Search engines may crawl everything. Cloudflare adds its own AI-crawler
// rules on top of this file, so those are not repeated here.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://talkmate.com.au/sitemap.xml',
  }
}
