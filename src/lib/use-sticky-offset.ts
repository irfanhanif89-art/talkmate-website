'use client'

import { useEffect, type RefObject } from 'react'

/**
 * While a bar is stuck to the bottom of the screen, publish its height as the
 * CSS variable --tm-sticky-h so the chat bubble (globals.css) can sit above it
 * instead of covering its buttons.
 */
export function useStickyOffset(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    const root = document.documentElement
    const el = ref.current
    if (!active || !el) {
      root.style.removeProperty('--tm-sticky-h')
      return
    }
    const publish = () => {
      const visible = getComputedStyle(el).display !== 'none'
      root.style.setProperty('--tm-sticky-h', visible ? `${el.offsetHeight}px` : '0px')
    }
    publish()
    const ro = new ResizeObserver(publish)
    ro.observe(el)
    window.addEventListener('resize', publish)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', publish)
      root.style.removeProperty('--tm-sticky-h')
    }
  }, [ref, active])
}
