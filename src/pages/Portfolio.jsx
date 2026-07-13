import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal from '../components/ScrollReveal'
import ProjectCard from '../components/ProjectCard'
import { projects, projectFilters } from '../data/content'

export default function Portfolio() {
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <div className="px-6 pt-32 pb-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="section-label mb-3">// Portfolio</p>
          <h1 className="text-4xl font-bold sm:text-5xl">
            Selected <span className="text-gradient">work</span>
          </h1>
          <p className="mt-4 max-w-xl text-muted">
            A mix of full stack products, storefronts and interface systems. Filter by category to
            explore.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-3">
            {projectFilters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                  filter === f
                    ? 'bg-grad-primary text-white shadow-glow'
                    : 'glass text-muted hover:text-ink'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center text-muted">No projects in this category yet.</p>
        )}
      </div>
    </div>
  )
}
