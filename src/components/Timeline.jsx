import { motion } from 'framer-motion'

export default function Timeline({ items }) {
  return (
    <div className="relative pl-8">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-blue via-accent-purple to-transparent" />
      <div className="space-y-10">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <span className="absolute -left-8 top-1.5 h-3.5 w-3.5 rounded-full bg-grad-primary shadow-glow ring-4 ring-void" />
            <p className="section-label mb-1">{item.year}</p>
            <h4 className="text-lg font-semibold text-ink">{item.title}</h4>
            <p className="mb-2 text-sm text-accent-purple/90">{item.place}</p>
            <p className="max-w-xl text-sm leading-relaxed text-muted">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
