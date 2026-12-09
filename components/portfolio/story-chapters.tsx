import Image from 'next/image'
import { siteContent } from '@/lib/site-content'
import { Reveal } from './reveal'
import { SectionLabel } from './section-label'

const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI']

export function StoryChapters() {
  const { chapters } = siteContent

  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="relative border-y border-border bg-card"
    >
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <SectionLabel index="II">The Story</SectionLabel>
            <h2
              id="story-title"
              className="text-chrome mt-10 text-balance text-5xl font-semibold uppercase leading-[0.9] tracking-[-0.04em] md:text-7xl"
            >
              Four notes on how I work
            </h2>
            <div className="relative mt-12 hidden aspect-4/3 overflow-hidden rounded-sm border border-border md:block">
              <Image
                src="/images/chrome-texture.png"
                alt=""
                fill
                sizes="40vw"
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent" />
            </div>
          </div>
        </div>

        <ol className="flex flex-col md:col-span-6 md:col-start-7">
          {chapters.map((chapter, i) => (
            <Reveal
              key={chapter.title}
              as="li"
              className="flex min-h-[60svh] flex-col justify-center gap-6 border-t border-border py-16 first:border-t-0 first:pt-0 md:py-24"
            >
              <p className="flex items-baseline gap-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
                <span className="text-primary">
                  Chapter {romanNumerals[i] ?? i + 1}
                </span>
                <span>{chapter.kicker}</span>
              </p>
              <h3 className="text-balance text-3xl font-medium leading-tight tracking-tight text-foreground md:text-5xl">
                {chapter.title}
              </h3>
              <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                {chapter.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
