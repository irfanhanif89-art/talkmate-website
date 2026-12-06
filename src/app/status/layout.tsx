import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/status', 'System status · TalkMate', 'Live status of the TalkMate AI receptionist service.')

export default function StatusLayout({ children }: { children: React.ReactNode }) {
  return children
}
