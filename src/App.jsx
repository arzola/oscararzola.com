import Hero from './components/Hero'
import Services from './components/Services'
import Demo from './components/Demo'
import WhoDoesWhat from './components/WhoDoesWhat'
import Relocation from './components/Relocation'
import CaseFiles from './components/CaseFiles'
import PracticeAreas from './components/PracticeAreas'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

const MARQUEE =
  "You don't need four guys! · Apps! · CRMs! · Integrations! · Websites! · Rollbacks included! · ".repeat(3)

function App() {
  return (
    <div className="min-h-screen flex flex-col text-zinc-900 font-body">
      <div className="scan-lines" aria-hidden="true" />
      <div className="rec-indicator" aria-hidden="true">
        <span className="rec-dot" />
        REC
      </div>

      <div className="marquee-container" aria-hidden="true">
        <div className="marquee-content">
          <span>{MARQUEE}</span>
          <span>{MARQUEE}</span>
        </div>
      </div>

      <header className="bg-os-red text-white text-center py-4 px-4">
        <p className="text-sm sm:text-base tracking-[0.2em] font-semibold uppercase">
          Website guy. App guy. CRM guy. Spreadsheet guy.
        </p>
      </header>

      <main className="flex-1">
        <Hero />
        <Services />
        <CaseFiles />
        <Demo />
        <WhoDoesWhat />
        <Relocation />
        <PracticeAreas />
        <Testimonials />
        <Contact />
      </main>

      <footer className="bg-os-red text-white py-4 px-4 text-center text-xs sm:text-sm uppercase tracking-[0.25em]">
        Not bug free · Se habla Español · <span className="flash-text">Act Now!</span>
      </footer>
    </div>
  )
}

export default App
