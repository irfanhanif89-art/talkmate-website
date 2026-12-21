'use client'

import { useRef, useState } from 'react'
import { track } from '@/lib/track'

// The "What is TalkMate" video: Irfan explains it in about two minutes.
// Nothing downloads until someone taps play, so it never slows the page down.
const SRC = '/video/what-is-talkmate.mp4'
const POSTER = '/video/what-is-talkmate-cover.jpg'
const CAPTIONS = '/video/what-is-talkmate.vtt'
export const INTRO_VIDEO_LENGTH = '2 min'

const MILESTONES = [25, 50, 75] as const

export default function IntroVideo({ location }: { location: 'home' | 'trial' }) {
  const ref = useRef<HTMLVideoElement>(null)
  const seen = useRef(new Set<string>())
  const [started, setStarted] = useState(false)

  // Each event counts once per page view, so replays and seeking don't inflate it.
  const once = (event: string, params: Record<string, string | number> = {}) => {
    const key = `${event}:${params.percent ?? ''}`
    if (seen.current.has(key)) return
    seen.current.add(key)
    track(event, { location, ...params })
  }

  const play = () => {
    setStarted(true)
    ref.current?.play().catch(() => setStarted(false))
  }

  const onTimeUpdate = () => {
    const v = ref.current
    if (!v || !v.duration) return
    const percent = (v.currentTime / v.duration) * 100
    for (const m of MILESTONES) if (percent >= m) once('intro_video_progress', { percent: m })
  }

  return (
    <div className="intro-video">
      <video
        ref={ref}
        poster={POSTER}
        preload="none"
        controls={started}
        playsInline
        aria-label="What is TalkMate? Video with Irfan, the founder"
        onPlay={() => { setStarted(true); once('intro_video_play') }}
        onTimeUpdate={onTimeUpdate}
        onEnded={() => once('intro_video_complete')}
      >
        <source src={SRC} type="video/mp4" />
        <track kind="captions" src={CAPTIONS} srcLang="en-AU" label="English" default />
      </video>
      {!started && (
        <button type="button" className="intro-video-play" onClick={play} aria-label="Play the What is TalkMate video">
          <span className="intro-video-pill">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5.1v13.8a1 1 0 0 0 1.5.86l11.2-6.9a1 1 0 0 0 0-1.72L9.5 4.24A1 1 0 0 0 8 5.1z" /></svg>
            <span>Watch the video <small>{INTRO_VIDEO_LENGTH}</small></span>
          </span>
        </button>
      )}
    </div>
  )
}
