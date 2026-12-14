import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free 14-day trial · TalkMate',
  description: 'We set up TalkMate to answer your phone, test it with you, then you try it free on your real calls for 14 days. No card needed.',
  alternates: { canonical: 'https://talkmate.com.au/trial' },
}

export default function TrialLayout({ children }: { children: React.ReactNode }) {
  return children
}
