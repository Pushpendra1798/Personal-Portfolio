import { siteContent } from '@/lib/site-content'
import { ProjectCard } from './project-card'
import { Reveal } from './reveal'
import { SectionLabel } from './section-label'

export function ProjectShowcase() {
  const { projects } = siteContent

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-44"
    >
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionLabel index="V">Selected Work</SectionLabel>
          <h2
            id="work-title"
            className="text-chrome mt-10 text-6xl font-semibold uppercase leading-[0.85] tracking-tighter md:text-8xl lg:text-9xl"
          >
            Work
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="max-w-sm text-pretty text-base leading-relaxed text-muted-foreground">
            A curated set of projects. Each one is documented as a story — the context, the
            decisions, and what it taught me.
          </p>
        </Reveal>
      </div>

      <ul className="mt-20 flex flex-col">
        {projects.map((project, i) => (
          <Reveal key={project.slug} as="li" delay={i * 80}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
