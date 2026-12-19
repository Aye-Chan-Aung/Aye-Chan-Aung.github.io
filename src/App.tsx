import { LazyMotion, domAnimation } from 'framer-motion'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { FeaturedResearch } from './components/FeaturedResearch'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { SideRail } from './components/SideRail'
import { Skills } from './components/Skills'
import { TopBar } from './components/TopBar'

function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <a
        href="#main"
        className="sr-only z-50 rounded-btn bg-white px-4 py-3 font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <div className="flex items-start gap-5 p-3 md:p-5">
        <SideRail />
        <div className="mx-auto flex min-w-0 max-w-content flex-auto flex-col gap-5">
          <TopBar />
          <main id="main" className="flex flex-col gap-5">
            <Hero />
            <About />
            <FeaturedResearch />
            <Projects />
            <Skills />
            <Education />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </LazyMotion>
  )
}

export default App
