import { LazyMotion, domAnimation } from 'framer-motion'
import { Footer } from './components/Footer'
import { SideRail } from './components/SideRail'
import { TopBar } from './components/TopBar'
import { projectSlugFromPath } from './lib/route'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { HomePage } from './pages/HomePage'

// Static site: each /projects/<slug>/ path is its own HTML file (see vite.config.ts),
// so a simple path check is all the routing we need.
const slug = projectSlugFromPath(window.location.pathname)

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
          {slug ? <CaseStudyPage slug={slug} /> : <HomePage />}
          <Footer />
        </div>
      </div>
    </LazyMotion>
  )
}

export default App
