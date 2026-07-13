import ScrollReveal from '../components/ScrollReveal'
import SkillBar from '../components/SkillBar'
import Timeline from '../components/Timeline'
import GradientMesh from '../components/GradientMesh'
import { bio, skills, education, experience, profile } from '../data/content'

export default function About() {
  return (
    <div className="px-6 pt-32 pb-24">
      <div className="relative mx-auto max-w-6xl">
        <GradientMesh className="opacity-60" />

        {/* Intro / Bio */}
        <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <ScrollReveal>
            <p className="section-label mb-3">// About Me</p>
            <h1 className="text-4xl font-bold sm:text-5xl">
              The person behind <span className="text-gradient">the code</span>
            </h1>
            <div className="mt-8 flex items-center gap-4">
              {profile.avatarImageUrl ? (
                <img
                  src={profile.avatarImageUrl}
                  alt={profile.name}
                  className="h-16 w-16 rounded-2xl object-cover shadow-glow"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-grad-primary font-mono text-lg font-bold text-white shadow-glow">
                  {profile.avatarInitials}
                </div>
              )}
              <div>
                <p className="font-semibold text-ink">{profile.name}</p>
                <p className="text-sm text-muted">{profile.location}</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="glass rounded-2xl p-8">
              <p className="whitespace-pre-line text-base leading-relaxed text-muted">{bio}</p>
            </div>
          </ScrollReveal>
        </div>

        {/* Skills */}
        <div className="relative mt-28">
          <ScrollReveal>
            <p className="section-label mb-3">// Skills</p>
            <h2 className="mb-12 text-3xl font-bold sm:text-4xl">What I work with</h2>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {Object.entries(skills).map(([category, list], catIndex) => (
              <ScrollReveal key={category} delay={catIndex * 0.1}>
                <div className="glass card-lift h-full rounded-2xl p-7">
                  <h3 className="mb-6 font-mono text-sm uppercase tracking-wider text-accent-purple">
                    {category}
                  </h3>
                  <div className="space-y-5">
                    {list.map((skill, i) => (
                      <SkillBar key={skill.name} {...skill} delay={i * 0.1} />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="relative mt-28">
          <ScrollReveal>
            <p className="section-label mb-3">// Education</p>
            <h2 className="mb-12 text-3xl font-bold sm:text-4xl">Academic timeline</h2>
          </ScrollReveal>
          <Timeline items={education} />
        </div>

        {/* Experience */}
        <div className="relative mt-28">
          <ScrollReveal>
            <p className="section-label mb-3">// Experience</p>
            <h2 className="mb-12 text-3xl font-bold sm:text-4xl">Where I've worked</h2>
          </ScrollReveal>
          <Timeline items={experience} />
        </div>
      </div>
    </div>
  )
}
