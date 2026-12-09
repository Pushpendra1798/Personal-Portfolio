import { Fragment } from 'react'
import { siteContent, type SkillGroup } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionLabel } from './section-label'

const cellSpans = [
  'lg:col-span-3',
  'lg:col-span-3',
  'md:col-span-2 lg:col-span-4',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'md:col-span-2 lg:col-span-2',
]

export function TechnicalSkills() {
  const { skillGroups } = siteContent

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-44">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionLabel index="IV">Technical Skills</SectionLabel>
            <h2
              id="skills-title"
              className="text-chrome mt-10 text-balance text-6xl font-semibold uppercase leading-[0.85] tracking-tighter md:text-8xl"
            >
              The Engineer
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="max-w-sm text-pretty text-base leading-relaxed text-muted-foreground">
              The toolkit, grouped by the layer of the stack it serves. No ratings, just the
              things I build with.
            </p>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.code}
              as="li"
              delay={(i % 3) * 80}
              className={cn('flex', cellSpans[i])}
            >
              <SkillCell group={group} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function SkillCell({ group }: { group: SkillGroup }) {
  const featured = group.layout === 'feature'

  return (
    <article
      className={cn(
        'group relative flex w-full flex-col justify-between gap-14 p-8 transition-colors duration-500 md:min-h-80 md:p-10',
        featured ? 'bg-background' : 'bg-card hover:bg-background',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 top-0 h-px origin-left bg-primary transition-transform duration-700 ease-out',
          featured ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
        )}
      />

      <header className="flex flex-col gap-3">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em]">
          <span className="text-primary">{group.code}</span>
          <span
            aria-hidden="true"
            className="h-px w-6 bg-border transition-all duration-500 group-hover:w-10 group-hover:bg-primary/60"
          />
        </p>
        <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-foreground">
          {group.category}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{group.note}</p>
      </header>

      <SkillBody group={group} />
    </article>
  )
}

function SkillBody({ group }: { group: SkillGroup }) {
  const { skills, layout } = group

  if (layout === 'display') {
    return (
      <ul className="flex flex-col">
        {skills.map((skill) => (
          <li
            key={skill}
            className="text-chrome text-5xl font-semibold uppercase leading-[0.95] tracking-[-0.04em] md:text-6xl"
          >
            {skill}
          </li>
        ))}
      </ul>
    )
  }

  if (layout === 'inline') {
    return (
      <p className="text-balance text-3xl font-medium leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl">
        {skills.map((skill, i) => (
          <Fragment key={skill}>
            {i > 0 && (
              <span aria-hidden="true" className="px-3 font-light text-primary/70">
                /
              </span>
            )}
            <span className="sr-only">{i > 0 ? ', ' : ''}</span>
            {skill}
          </Fragment>
        ))}
      </p>
    )
  }

  if (layout === 'feature') {
    return (
      <ul className="flex flex-col">
        {skills.map((skill) => (
          <li
            key={skill}
            className="text-balance text-4xl font-semibold uppercase leading-[0.9] tracking-[-0.04em] text-primary md:text-5xl"
          >
            {skill}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className="flex flex-col">
      {skills.map((skill) => (
        <li
          key={skill}
          className="flex items-center justify-between gap-4 border-t border-border py-3 text-lg leading-snug text-foreground first:border-t-0 md:text-xl"
        >
          <span>{skill}</span>
          <span
            aria-hidden="true"
            className="h-px w-0 shrink-0 bg-primary transition-all duration-500 group-hover:w-6"
          />
        </li>
      ))}
    </ul>
  )
}
