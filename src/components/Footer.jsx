import { Github, Linkedin, Instagram, Mail, ArrowUpRight } from 'lucide-react'
import { profile, socials, nav } from '../data/content'

const iconMap = { github: Github, linkedin: Linkedin, instagram: Instagram, mail: Mail }

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              {profile.avatarImageUrl ? (
                <img
                  src={profile.avatarImageUrl}
                  alt={profile.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-grad-primary font-mono text-sm font-semibold text-white">
                  {profile.avatarInitials}
                </div>
              )}
              <p className="font-mono text-sm font-semibold text-ink">
                {profile.avatarInitials}
                <span className="text-muted">.dev</span>
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{profile.intro}</p>
          </div>

          <div className="flex gap-8">
            <div>
              <p className="section-label mb-3">Navigate</p>
              <ul className="space-y-2">
                {nav.map((item) => (
                  <li key={item.path}>
                    <a href={item.path} className="text-sm text-muted transition-colors hover:text-ink">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="section-label mb-3">Connect</p>
              <ul className="space-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="group flex items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
                    >
                      {s.label}
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/[0.06] pt-6 md:flex-row">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. Build with💖
          </p>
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
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-muted transition-all duration-300 hover:text-white hover:shadow-glow"
                >
                  <Icon size={15} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
