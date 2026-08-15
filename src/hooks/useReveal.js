import { useEffect, useRef, useState } from 'react'

/**
 * Fades an element in once it scrolls into view. Fires once, then
 * disconnects. Respects prefers-reduced-motion by skipping straight
 * to visible.
 */
export function useReveal(options) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setVisible(true)
      return
    }

    // If the element is already on screen, or already scrolled past, by the
    // time this mounts — a direct #hash link, a scroll position restored on
    // refresh, a fast jump via End/scrollbar — reveal it immediately rather
    // than waiting on an intersection event that may never fire for it.
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px', ...options },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [options])

  return [ref, visible]
}
