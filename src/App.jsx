import Hero from './components/Hero'
import Demo from './components/Demo'
import WhoDoesWhat from './components/WhoDoesWhat'
import Relocation from './components/Relocation'
import CaseFiles from './components/CaseFiles'
import PracticeAreas from './components/PracticeAreas'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

const MARQUEE =
  "You don't need a guy! · Get your site out! · Se habla WordPress! · Rollbacks included! · ".repeat(3)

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
          Need to change one phone number on your website?
        </p>
      </header>

      <main className="flex-1">
        <Hero />
        <Demo />
        <WhoDoesWhat />
        <Relocation />
        <CaseFiles />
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
