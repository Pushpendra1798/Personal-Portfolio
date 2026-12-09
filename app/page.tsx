import { EducationTimeline } from '@/components/portfolio/education-timeline'
import { Hero } from '@/components/portfolio/hero'
import { TechnicalSkills } from '@/components/portfolio/technical-skills'
import { Introduction } from '@/components/portfolio/introduction'
import { ProjectShowcase } from '@/components/portfolio/project-showcase'
import { SiteFooter } from '@/components/portfolio/site-footer'
import { SiteNav } from '@/components/portfolio/site-nav'
import { StoryChapters } from '@/components/portfolio/story-chapters'

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Introduction />
        <StoryChapters />
        <EducationTimeline />
        <TechnicalSkills />
        <ProjectShowcase />
      </main>
      <SiteFooter />
    </>
  )
}
