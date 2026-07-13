import { useEffect, useRef } from 'react'

/**
 * A soft radial glow that follows the pointer with easing.
 * Purely decorative, pointer-events disabled, hidden on touch devices
 * and respects prefers-reduced-motion.
 */
export default function CursorGlow() {
  const dotRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = window.matchMedia('(hover: none)').matches
    if (prefersReduced || isTouch) return

    const handleMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', handleMove)

    let raf
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.08
      pos.current.y += (target.current.y - pos.current.y) * 0.08
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x - 250}px, ${pos.current.y - 250}px, 0)`
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[500px] w-[500px] rounded-full opacity-40 blur-[100px] will-change-transform md:block"
      style={{
        background: 'radial-gradient(circle, rgba(79,124,255,0.35) 0%, rgba(168,85,247,0.18) 45%, transparent 70%)',
      }}
    />
  )
}
