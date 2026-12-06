import { pageMeta } from '@/lib/seo'
import { posts } from '../data/posts'

// The post page is a client component, so its title is set here.
export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = posts.find(p => p.slug === params.slug)
  if (!post) return { title: 'Blog · TalkMate' }
  return pageMeta(`/blog/${post.slug}`, `${post.title} · TalkMate`, post.excerpt)
}

export default function BlogPostLayout({ children }: { children: React.ReactNode }) {
  return children
}
