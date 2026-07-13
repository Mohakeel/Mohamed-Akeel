import { useEffect, useState } from 'react'
import { profile } from '../data/content'

/**
 * Signature element: a glass "editor window" that types out each of the
 * profile's roles like an assignment in code, then erases and moves on.
 */
export default function TerminalCard() {
  const roles = profile.roles
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex % roles.length]
    const speed = deleting ? 35 : 65
    const pause = 1400

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1))
        } else {
          setTimeout(() => setDeleting(true), pause)
        }
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1))
        } else {
          setDeleting(false)
          setRoleIndex((i) => i + 1)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [text, deleting, roleIndex, roles])

  return (
    <div className="glass-strong w-full max-w-md rounded-2xl p-1 shadow-card">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-3 font-mono text-[11px] text-muted">profile.js</span>
      </div>
      <div className="px-5 py-6 font-mono text-sm leading-relaxed">
        <p className="text-muted">
          <span className="text-accent-purple">const</span> <span className="text-accent-cyan">developer</span> = {'{'}
        </p>
        <p className="pl-4">
          <span className="text-ink/70">name:</span> <span className="text-accent-blue">'{profile.name}'</span>,
        </p>
        <p className="pl-4 min-h-[1.5em]">
          <span className="text-ink/70">role:</span> <span className="text-accent-blue">'{text}</span>
          <span className="animate-blink text-accent-blue">|</span>
          <span className="text-accent-blue">'</span>,
        </p>
        <p className="pl-4">
          <span className="text-ink/70">available:</span> <span className="text-accent-pink">true</span>
        </p>
        <p className="text-muted">{'}'}</p>
      </div>
    </div>
  )
}
