import { ArrowUpRight } from 'lucide-react'
import { siteContent } from '@/lib/site-content'
import { SectionLabel } from './section-label'

export function SiteFooter() {
  const { email, socials, name, location } = siteContent

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-border">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-28 md:px-10 md:pt-40">
        <SectionLabel index="VI">Contact</SectionLabel>

        <h2 className="mt-10 max-w-4xl text-balance text-4xl font-medium leading-[1.1] tracking-tight text-foreground md:text-6xl">
          Good ideas start with a conversation. Let&apos;s build something meaningful.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Whether it&apos;s an exciting opportunity, a technical discussion,
          a collaboration, or simply exchanging ideas — I&apos;m always
          happy to connect with curious minds and people who love building
          meaningful things.
        </p>

        <a
          href={`mailto:${email}`}
          className="group mt-12 inline-flex items-center gap-4 border-b border-border pb-3 text-2xl font-medium tracking-tight text-foreground transition-colors hover:border-primary hover:text-primary md:text-4xl"
        >
          Let's connect
          <ArrowUpRight
            className="size-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:size-8"
            aria-hidden="true"
          />
        </a>

        <div className="mt-28 grid gap-10 border-t border-border pt-10 md:grid-cols-3">
          <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.2em]">
            <span className="text-muted-foreground">Elsewhere</span>
            <ul className="flex flex-col gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="text-foreground transition-colors hover:text-primary"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.2em]">
            <span className="text-muted-foreground">Location</span>
            <span className="text-foreground">{location}</span>
          </div>
          <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.2em] md:items-end">
            <a href="#top" className="text-foreground transition-colors hover:text-primary">
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p
            aria-hidden="true"
            className="text-chrome select-none text-[clamp(3rem,13vw,11rem)] font-semibold uppercase leading-[0.8] tracking-[-0.055em] opacity-40"
          >
            {name.full}
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {'©'} {new Date().getFullYear()} EVERY PIXEL, EVERY LINE — MADE WITH LOVE❤️
          </p>
        </div>
      </div>
    </footer>
  )
}
