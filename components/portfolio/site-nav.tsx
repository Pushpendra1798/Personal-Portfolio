import { siteContent } from '@/lib/site-content'

export function SiteNav() {
  const { name, nav } = siteContent
  const initials = `${name.first[0]}${name.last[0]}`

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10"
      >
        <a
          href="#top"
          className="flex items-center gap-3 font-mono text-xs  tracking-[0.25em] text-foreground"
        >
          <span className="flex size-8 items-center justify-center uppercase rounded-full border border-border text-[0.65rem]">
            {initials}
          </span>
          <span className="hidden sm:inline">&lt;/pushpa&gt;</span>
        </a>

        <ul className="flex items-center gap-6 rounded-full border border-border bg-background/60 px-5 py-2.5 backdrop-blur-md md:gap-8">
          {nav.map((item) => (
            <li
              key={item.href}
              className={'desktopOnly' in item && item.desktopOnly ? 'hidden lg:list-item' : undefined}
            >
              <a
                href={item.href}
                className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
