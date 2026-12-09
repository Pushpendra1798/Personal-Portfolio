import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/site-content'

type ProjectCardProps = {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="group relative grid gap-8 border-t border-border py-10 transition-colors md:grid-cols-12 md:items-center md:py-14">
      <div className="flex items-baseline gap-6 md:col-span-6">
        <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="flex flex-col gap-3">
          <h3 className="text-4xl font-semibold uppercase leading-none tracking-[-0.04em] text-foreground transition-colors group-hover:text-primary md:text-6xl">
            <a
              href={`#${project.slug}`}
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-primary"
            >
              {project.title}
            </a>
          </h3>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {project.discipline} <span aria-hidden="true">/</span>{' '}
            <span className="sr-only">Year: </span>
            {project.year}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-5 md:col-span-4">
        <p className="text-pretty text-base leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.15em] text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between gap-6 md:col-span-2 md:justify-end">
        {project.image ? (
          <div className="relative aspect-square w-20 overflow-hidden rounded-sm border border-border grayscale transition-all duration-500 group-hover:grayscale-0 md:w-24">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="96px"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        ) : (
          <span aria-hidden="true" />
        )}
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:text-primary"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </article>
  )
}
