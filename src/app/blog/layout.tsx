import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/blog', 'Blog · TalkMate', 'Practical guides for Australian small businesses on missed calls, after-hours answering and AI receptionists.')

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
