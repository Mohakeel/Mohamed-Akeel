import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

/**
 * Primary / secondary CTA button with glow-on-hover micro-interaction.
 * Renders a <Link> for internal routes ("/portfolio"), an <a> for
 * external / mailto links, or a <button> when onClick is provided.
 */
export default function GlowButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  icon: Icon,
}) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium text-sm tracking-wide transition-all duration-300 focus-visible:outline-none'

  const styles =
    variant === 'primary'
      ? 'btn-glow bg-grad-primary text-white shadow-glow hover:shadow-[0_0_45px_rgba(168,85,247,0.5)]'
      : 'glass text-ink hover:border-accent-blue/50 hover:bg-white/[0.06]'

  const content = (
    <motion.span
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${styles} ${className}`}
    >
      {children}
      {Icon && <Icon size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />}
    </motion.span>
  )

  if (to) {
    return (
      <Link to={to} className="group">
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group">
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className="group">
      {content}
    </button>
  )
}
