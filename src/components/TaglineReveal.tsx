import { useEffect, useRef, useState } from 'react'

const TAGLINE =
  'Software built in the open, tested end to end, and documented without inflated claims.'
const WORDS = TAGLINE.split(' ')

function shouldRevealImmediately(): boolean {
  if (typeof window === 'undefined') return true
  const reduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return reduced || typeof IntersectionObserver === 'undefined'
}

export default function TaglineReveal() {
  const ref = useRef<HTMLElement | null>(null)
  const [revealedCount, setRevealedCount] = useState(() =>
    shouldRevealImmediately() ? WORDS.length : 0
  )

  useEffect(() => {
    if (shouldRevealImmediately()) return
    const node = ref.current
    if (!node) return

    let timer: number | undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          let count = 0
          timer = window.setInterval(() => {
            count += 1
            setRevealedCount(count)
            if (count >= WORDS.length && timer) {
              window.clearInterval(timer)
            }
          }, 65)
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      if (timer) window.clearInterval(timer)
    }
  }, [])

  return (
    <section ref={ref} className="section tagline-section" aria-label="Engineering principle">
      <div className="container">
        <p className="tagline-reveal">
          {WORDS.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className={`tagline-word${index < revealedCount ? ' tagline-word--active' : ''}`}
            >
              {word}
              {index < WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
