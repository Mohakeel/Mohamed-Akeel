import { ArrowRight, Mail, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import GlowButton from '../components/GlowButton'
import GradientMesh from '../components/GradientMesh'
import ScrollReveal from '../components/ScrollReveal'
import TerminalCard from '../components/TerminalCard'
import ProjectCard from '../components/ProjectCard'
import { profile, projects } from '../data/content'
import { Link } from 'react-router-dom'

export default function Home() {
  const featured = projects.slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-20">
        <GradientMesh />
        <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <ScrollReveal direction="up">
              <span className="section-label mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2">
                <Sparkles size={13} className="text-accent-purple" />
                Available for new projects
              </span>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.08}>
              <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Hi, I'm <span className="text-gradient">Mohamed Akeel</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.16}>
              <p className="mt-5 font-mono text-lg text-accent-blue sm:text-xl">Design • Develop • Deliver</p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.24}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">Passionate Full-Stack Developer focused on building responsive, scalable, and user-friendly web applications with modern technologies. I enjoy turning ideas into real-world digital experiences.</p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.32}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <GlowButton to="/portfolio" icon={ArrowRight}>
                  View Portfolio
                </GlowButton>
                <GlowButton to="/contact" variant="secondary" icon={Mail}>
                  Contact Me
                </GlowButton>
              </div>
            </ScrollReveal>
          </div>

          <div className="hidden justify-self-end lg:flex">
            <ScrollReveal direction="left" delay={0.2}>
              <TerminalCard />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Professional Hero Image Section */}
      <section className="relative px-6 py-24 overflow-hidden">
        <GradientMesh className="opacity-30" />
        <div className="relative mx-auto max-w-3xl">
          <ScrollReveal>
            <div className="flex justify-center">
              <style>{`
                @keyframes float {
                  0%, 100% {
                    transform: translateY(0px) scale(1);
                  }
                  50% {
                    transform: translateY(-25px) scale(1.02);
                  }
                }
                
                @keyframes pulse-glow {
                  0%, 100% {
                    box-shadow: 0 0 20px rgba(168, 85, 247, 0.3), 0 0 40px rgba(59, 130, 246, 0.1);
                  }
                  50% {
                    box-shadow: 0 0 40px rgba(168, 85, 247, 0.6), 0 0 80px rgba(59, 130, 246, 0.3);
                  }
                }
                
                @keyframes rotate-border {
                  0% {
                    transform: rotate(0deg);
                  }
                  100% {
                    transform: rotate(360deg);
                  }
                }
                
                @keyframes shimmer {
                  0%, 100% {
                    opacity: 0.5;
                  }
                  50% {
                    opacity: 1;
                  }
                }
                
                .ellipse-container {
                  animation: float 6s ease-in-out infinite;
                }
                
                .ellipse-border {
                  animation: rotate-border 20s linear infinite;
                }
                
                .ellipse-glow {
                  animation: pulse-glow 3s ease-in-out infinite;
                }
                
                .shimmer-orbit {
                  animation: shimmer 2s ease-in-out infinite;
                }
              `}</style>
              
              <div className="group relative ellipse-container">
                {/* Rotating gradient border */}
                <div className="absolute inset-0 ellipse-border rounded-[50%] bg-gradient-to-r from-accent-purple via-accent-blue to-accent-purple opacity-0 blur-xl group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    clipPath: 'ellipse(55% 60%)',
                    width: '480px',
                    height: '520px',
                  }}
                />
                
                {/* Outer glow effect */}
                <div className="absolute inset-0 ellipse-glow rounded-[50%]"
                  style={{
                    clipPath: 'ellipse(55% 60%)',
                    width: '480px',
                    height: '520px',
                    background: 'radial-gradient(ellipse at center, rgba(168, 85, 247, 0.2) 0%, rgba(59, 130, 246, 0.1) 100%)',
                  }}
                />
                
                {/* Main image ellipse */}
                <div className="relative overflow-hidden rounded-[50%]"
                  style={{
                    clipPath: 'ellipse(55% 60%)',
                    width: '480px',
                    height: '520px',
                  }}
                >
                  <img
                    src="/Images/Hero_image.png"
                    alt="Professional Portfolio Photo"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Animated overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                {/* Decorative orbiting dots */}
                <div className="absolute inset-0" style={{width: '480px', height: '520px'}}>
                  {/* Dot 1 */}
                  <div className="absolute shimmer-orbit"
                    style={{
                      width: '8px',
                      height: '8px',
                      background: 'radial-gradient(circle, rgba(168, 85, 247, 1), rgba(168, 85, 247, 0.3))',
                      borderRadius: '50%',
                      top: '-8px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      animation: 'rotate-border 20s linear infinite',
                      boxShadow: '0 0 10px rgba(168, 85, 247, 0.8)',
                    }}
                  />
                  
                  {/* Dot 2 */}
                  <div className="absolute shimmer-orbit"
                    style={{
                      width: '6px',
                      height: '6px',
                      background: 'radial-gradient(circle, rgba(59, 130, 246, 1), rgba(59, 130, 246, 0.3))',
                      borderRadius: '50%',
                      bottom: '-6px',
                      right: '20px',
                      animation: 'rotate-border 25s linear infinite reverse',
                      boxShadow: '0 0 8px rgba(59, 130, 246, 0.8)',
                    }}
                  />
                  
                  {/* Dot 3 */}
                  <div className="shimmer-orbit"
                    style={{
                      width: '6px',
                      height: '6px',
                      background: 'radial-gradient(circle, rgba(168, 85, 247, 0.8), rgba(168, 85, 247, 0.2))',
                      borderRadius: '50%',
                      bottom: '20px',
                      left: '-6px',
                      animation: 'rotate-border 30s linear infinite',
                      boxShadow: '0 0 8px rgba(168, 85, 247, 0.6)',
                      position: 'absolute',
                    }}
                  />
                </div>

                {/* Ambient glow blobs */}
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent-purple/10 blur-3xl animate-pulse" />
                <div className="absolute -left-12 -bottom-12 h-32 w-32 rounded-full bg-accent-blue/10 blur-3xl animate-pulse" />
              </div>
            </div>
          </ScrollReveal>

          {/* Scroll Indicator below image */}
          <ScrollReveal delay={0.1}>
            <div className="mt-12 flex flex-col items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Scroll</span>
              <div className="flex h-10 w-6 justify-center rounded-full border border-white/15 p-1.5">
                <motion.span
                  animate={{ y: [0, 14, 0], opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-1.5 w-1.5 rounded-full bg-accent-blue"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quick stats strip */}


      {/* Featured work preview */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <p className="section-label mb-3">// Featured Work</p>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-bold sm:text-4xl">Recent projects</h2>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 font-mono text-sm text-accent-blue hover:text-accent-purple"
              >
                View all projects <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="px-6 pb-24">
        <ScrollReveal>
          <div className="glass-strong relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-8 py-16 text-center">
            <GradientMesh />
            <div className="relative">
              <h2 className="text-3xl font-bold sm:text-4xl">Have a project in mind?</h2>
              <p className="mx-auto mt-4 max-w-lg text-muted">
                Let's build something fast, thoughtful and a little bit delightful.
              </p>
              <div className="mt-8 flex justify-center">
                <GlowButton to="/contact" icon={ArrowRight}>
                  Start a conversation
                </GlowButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  )
}
