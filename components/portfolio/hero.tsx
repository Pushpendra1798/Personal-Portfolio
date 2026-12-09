import { HumanArtwork } from './human-artwork'
import { ArrowDown } from 'lucide-react'
import { siteContent } from '@/lib/site-content'

export function Hero() {
  const { name, role, location, availability } = siteContent

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden"
    >
    <HumanArtwork />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-12 pt-32 md:px-10 md:pb-16">
        <p
          className="animate-rise mb-8 font-mono text-xs uppercase tracking-[0.3em] text-primary"
          style={{ animationDelay: '100ms' }}
        >
          The Human Behind the Code
        </p>

        <h1
          id="hero-title"
          className="text-chrome w-fit text-[clamp(3rem,8vw,14rem)] font-semibold uppercase leading-[0.85] tracking-[-0.055em]"
        >
          <span className="animate-rise block" style={{ animationDelay: '250ms' }}>
            {name.first}
          </span>
          <span
            className="animate-rise flex items-center gap-[0.25em]"
            style={{ animationDelay: '400ms' }}
          >
            <span aria-hidden="true" className="h-px flex-1 bg-accent/60" />
            <span>{name.last}</span>
          </span>
        </h1>

        <div
          className="animate-rise mt-12 grid gap-8 border-t border-border pt-6 md:grid-cols-[1fr_auto] md:items-end"
          style={{ animationDelay: '650ms' }}
        >
          <dl className="grid grid-cols-2 gap-6 font-mono text-xs uppercase tracking-[0.2em] sm:grid-cols-3">
            <div className="flex flex-col gap-2">
              <dt className="text-muted-foreground">Role</dt>
              <dd className="text-foreground">{role}</dd>
            </div>
            <div className="flex flex-col gap-2">
              <dt className="text-muted-foreground">Based in</dt>
              <dd className="text-foreground">{location}</dd>
            </div>
            <div className="col-span-2 flex flex-col gap-2 sm:col-span-1">
              <dt className="text-muted-foreground">Status</dt>
              <dd className="flex items-center gap-2 text-foreground">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                {availability}
              </dd>
            </div>
          </dl>

          <a
            href="#intro"
            className="group flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Begin the story
            <span className="flex size-10 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:text-primary">
              <ArrowDown className="size-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
