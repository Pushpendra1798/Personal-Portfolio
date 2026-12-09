import { siteContent } from '@/lib/site-content'
import { Reveal } from './reveal'
import { SectionLabel } from './section-label'

export function Introduction() {
  const { intro } = siteContent

  return (
    <section
      id="intro"
      aria-labelledby="intro-title"
      className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-44"
    >
      <Reveal>
        <SectionLabel index="I">Introduction</SectionLabel>
      </Reveal>

      <Reveal delay={100}>
        <h2
          id="intro-title"
          className="mt-10 max-w-5xl text-balance text-3xl font-medium leading-[1.15] tracking-tight text-foreground md:text-5xl lg:text-6xl"
        >
          {intro.lead}
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12">
        {intro.body.map((paragraph, i) => (
          <Reveal
            key={i}
            delay={200 + i * 120}
            className={i === 0 ? 'md:col-span-5 md:col-start-6' : 'md:col-span-4'}
          >
            <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {paragraph}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
