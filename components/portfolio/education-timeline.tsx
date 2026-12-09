import { siteContent, type Education } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionLabel } from './section-label'

const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI']

export function EducationTimeline() {
  const { education } = siteContent

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-44"
    >
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionLabel index="III">Education</SectionLabel>
          <h2
            id="education-title"
            className="text-chrome mt-10 text-balance text-6xl font-semibold uppercase leading-[0.85] tracking-tighter md:text-8xl"
          >
            The Foundation
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="max-w-sm text-pretty text-base leading-relaxed text-muted-foreground">
            Three chapters of formal study, from school fundamentals in Singrauli to engineering
            with data in Bhopal.
          </p>
        </Reveal>
      </div>

      <ol className="mt-20 flex flex-col md:mt-28">
        {education.map((entry, i) => (
          <Reveal key={entry.degree} as="li" delay={i * 80}>
            <TimelineEntry
              entry={entry}
              chapter={romanNumerals[i] ?? String(i + 1)}
              isLast={i === education.length - 1}
            />
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

type TimelineEntryProps = {
  entry: Education
  chapter: string
  isLast: boolean
}

function TimelineEntry({ entry, chapter, isLast }: TimelineEntryProps) {
  const featured = Boolean(entry.featured)

  return (
    <article className="group grid grid-cols-[auto_1fr] gap-x-6 md:grid-cols-12 md:gap-x-10">
      <div
        aria-hidden="true"
        className="relative row-span-2 flex w-3 justify-center md:col-start-4 md:row-span-1 md:row-start-1 md:w-auto"
      >
        <span className={cn('absolute top-0 w-px bg-border', isLast ? 'h-20 md:h-24' : 'inset-y-0')} />
        {featured && (
          <span className="absolute top-0 h-20 w-px bg-linear-to-b from-transparent to-primary md:h-24" />
        )}
        <span
          className={cn(
            'relative mt-16 flex size-3 items-center justify-center rounded-full border transition-all duration-500 md:mt-20',
            featured
              ? 'border-primary bg-primary shadow-[0_0_18px_var(--primary)]'
              : 'border-primary/50 bg-background group-hover:border-primary group-hover:bg-primary group-hover:shadow-[0_0_14px_var(--primary)]',
          )}
        >
          {featured && (
            <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-40 motion-reduce:hidden" />
          )}
        </span>
      </div>

      <div className="col-start-2 flex flex-col gap-3 border-t border-border pt-14 transition-colors duration-500 group-hover:border-primary/40 md:col-span-3 md:col-start-1 md:row-start-1 md:pt-18 md:pb-16">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
          Ch. {chapter}
        </p>
        <p
          className={cn(
            'font-semibold leading-none tracking-[-0.04em]',
            featured ? 'text-chrome text-6xl md:text-7xl' : 'text-5xl text-foreground/80',
          )}
        >
          {entry.startYear}
        </p>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {'→ '}
          {entry.endYear}
        </p>
      </div>

      <div
        className={cn(
          'col-start-2 flex flex-col gap-6 pt-8 pb-16 md:col-span-8 md:col-start-5 md:row-start-1 md:border-t md:border-border md:pt-18 md:transition-colors md:duration-500 md:group-hover:border-primary/40',
          featured ? 'md:pb-24' : 'md:pb-16',
        )}
      >
        {entry.status && (
          <p className="flex w-fit items-center gap-2 rounded-full border border-primary/40 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-primary">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
            {entry.status}
          </p>
        )}

        <div className="flex flex-col gap-3 transition-transform duration-500 ease-out group-hover:translate-x-2 motion-reduce:transform-none">
          <h3
            className={cn(
              'text-balance font-semibold uppercase tracking-[-0.03em]',
              featured
                ? 'text-chrome text-4xl leading-[0.9] md:text-6xl lg:text-7xl'
                : 'text-2xl leading-tight text-foreground md:text-4xl',
            )}
          >
            {entry.degree}
          </h3>
          {entry.field && (
            <p
              className={cn(
                'text-pretty leading-relaxed',
                featured ? 'text-lg text-foreground md:text-2xl' : 'text-base text-muted-foreground md:text-lg',
              )}
            >
              {entry.field}
            </p>
          )}
        </div>

        <dl className="mt-2 flex flex-wrap gap-x-12 gap-y-4 font-mono text-xs uppercase tracking-[0.2em]">
          <div className="flex flex-col gap-1.5">
            <dt className="text-muted-foreground">Institution</dt>
            <dd className="text-foreground">{entry.institution}</dd>
          </div>
          <div className="flex flex-col gap-1.5">
            <dt className="text-muted-foreground">Period</dt>
            <dd className="text-foreground">{entry.period}</dd>
          </div>
          {entry.result && (
            <div className="flex flex-col gap-1.5">
              <dt className="text-muted-foreground">Result</dt>
              <dd className="text-primary">{entry.result}</dd>
            </div>
          )}
        </dl>
      </div>
    </article>
  )
}
