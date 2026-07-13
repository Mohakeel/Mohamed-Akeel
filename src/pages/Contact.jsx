import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Instagram, Mail, Send, CheckCircle2 } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import GradientMesh from '../components/GradientMesh'
import { profile, socials } from '../data/content'
import { sendContactEmail } from '../services/emailService'

const iconMap = { github: Github, linkedin: Linkedin, instagram: Instagram, mail: Mail }

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    try {
      await sendContactEmail(formRef.current)
      
      console.log('✅ Email sent successfully')
      setStatus('sent')
      formRef.current.reset()

      // Reset to idle after 3 seconds
      setTimeout(() => {
        setStatus('idle')
      }, 3000)
    } catch (error) {
      console.error('❌ Error sending email:', error.message)
      setStatus('error')
      setErrorMessage(error.message || 'Failed to send message. Please try again.')
    }
  }

  return (
    <div className="relative px-6 pt-32 pb-24">
      <GradientMesh className="opacity-50" />
      <div className="relative mx-auto max-w-5xl">
        <ScrollReveal>
          <p className="section-label mb-3 text-center">// Contact</p>
          <h1 className="text-center text-4xl font-bold sm:text-5xl">
            Let's build something <span className="text-gradient">great</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-center text-muted">
            Have a role, a project, or just want to say hi? My inbox is always open.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          {/* Contact info / socials */}
          <ScrollReveal direction="right" delay={0.1}>
            <div className="glass flex h-full flex-col justify-between rounded-2xl p-8">
              <div>
                <h3 className="text-xl font-semibold text-ink">Get in touch</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  I typically reply within 24–48 hours. For quicker responses, email works best.
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-accent-blue hover:text-accent-purple"
                >
                  <Mail size={15} /> {profile.email}
                </a>
              </div>

              <div className="mt-10">
                <p className="section-label mb-4">Find me on</p>
                <div className="flex gap-3">
                  {socials.map((s) => {
                    const Icon = iconMap[s.icon]
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target={s.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        aria-label={s.label}
                        className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:text-white hover:shadow-glow"
                      >
                        <Icon size={17} />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal direction="left" delay={0.15}>
            <form ref={formRef} onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8">
              {errorMessage && (
                <div className="mb-6 rounded-xl bg-red-500/15 border border-red-500/30 px-4 py-3 text-sm text-red-300">
                  {errorMessage}
                </div>
              )}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-all focus:border-accent-blue/60 focus:bg-white/[0.05]"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="email" className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    placeholder="jane@email.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-all focus:border-accent-blue/60 focus:bg-white/[0.05]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="subject" className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    placeholder="What is this about?"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-all focus:border-accent-blue/60 focus:bg-white/[0.05]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me a bit about your project…"
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-all focus:border-accent-blue/60 focus:bg-white/[0.05]"
                  />
                </div>
                <input type="hidden" name="time" value={new Date().toLocaleString('en-US', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                  hour12: true
                })} />
              </div>

              <motion.button
                type="submit"
                disabled={status !== 'idle'}
                whileHover={{ scale: status === 'idle' ? 1.02 : 1 }}
                whileTap={{ scale: status === 'idle' ? 0.98 : 1 }}
                className={`btn-glow mt-7 flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium shadow-glow transition-all disabled:opacity-80 ${
                  status === 'error'
                    ? 'bg-red-500/70 text-white'
                    : status === 'sent'
                      ? 'bg-green-500/70 text-white'
                      : 'bg-grad-primary text-white'
                }`}
              >
                {status === 'idle' && (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
                {status === 'sending' && (
                  <>
                    Sending
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                      className="h-3.5 w-3.5 rounded-full border-2 border-white/30 border-t-white"
                    />
                  </>
                )}
                {status === 'sent' && (
                  <>
                    Message Sent <CheckCircle2 size={16} />
                  </>
                )}
                {status === 'error' && (
                  <>
                    Failed to Send ✕
                  </>
                )}
              </motion.button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}
