import { motion } from 'framer-motion'

export default function ScrollIndicator() {
  return (
    <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Scroll</span>
      <div className="flex h-10 w-6 justify-center rounded-full border border-white/15 p-1.5">
        <motion.span
          animate={{ y: [0, 14, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-1.5 w-1.5 rounded-full bg-accent-blue"
        />
      </div>
    </div>
  )
}
