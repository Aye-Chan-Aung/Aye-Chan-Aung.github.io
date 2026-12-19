import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Education } from '../components/Education'
import { FeaturedResearch } from '../components/FeaturedResearch'
import { Hero } from '../components/Hero'
import { Projects } from '../components/Projects'
import { Skills } from '../components/Skills'

export function HomePage() {
  return (
    <main id="main" className="flex flex-col gap-5">
      <Hero />
      <About />
      <FeaturedResearch />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </main>
  )
}
