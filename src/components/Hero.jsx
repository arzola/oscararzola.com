import { useEffect, useState } from 'react'
import Countdown from './Countdown'

export default function Hero() {
  const [glitching, setGlitching] = useState(false)

  useEffect(() => {
    let reset
    const glitch = () => {
      setGlitching(true)
      reset = setTimeout(() => setGlitching(false), 500)
    }
    const first = setTimeout(glitch, 5000)
    const interval = setInterval(glitch, 30000)
    return () => {
      clearTimeout(first)
      clearTimeout(reset)
      clearInterval(interval)
    }
  }, [])

  return (
    <section className="bg-os-yellow paper-texture relative">
      <svg className="coffee-stain w-[120px] h-[120px]" style={{ top: '15%', right: '5%' }} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="45" fill="none" stroke="#5c3d2e" strokeWidth="8" opacity="0.3" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="#5c3d2e" strokeWidth="4" opacity="0.2" />
      </svg>

      <div className="mx-auto max-w-6xl flex flex-col lg:flex-row-reverse items-start gap-10 px-6 py-10 lg:py-16">
        <div className="lg:w-7/12 flex flex-col items-start gap-6 relative">
          <div className="flex flex-wrap items-center gap-3">
            <p className="seen-on-badge">WordPress core contributor · H5P community maintainer</p>
            <a
              href="https://github.com/arzola"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold underline decoration-dotted underline-offset-4"
            >
              As seen on GitHub!
            </a>
          </div>

          <h1
            className={`font-display text-5xl sm:text-6xl md:text-7xl leading-tight uppercase tracking-[0.06em] vhs-title ${glitching ? 'glitching' : ''}`}
            data-text={"You don't need\nfour guys."}
          >
            You don&apos;t need <span className="block text-os-red">four guys.</span>
          </h1>

          <p className="font-script text-2xl sm:text-3xl">
            You need one guy. Hi, I&apos;m Os.
          </p>

          <p className="text-lg max-w-xl">
            I build apps, SaaS products, CRMs and the integrations that hold a business
            together. I also move websites to a place where your AI can run them.{' '}
            <strong className="font-semibold">
              The site is a joke. The work is not.
            </strong>
          </p>

          <Countdown />

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#contact"
              className="pulse-btn inline-flex items-center justify-center rounded-md border-2 border-black bg-os-red px-7 py-3.5 text-base sm:text-lg font-semibold uppercase tracking-[0.2em] text-white shadow-[6px_6px_0_0_rgba(0,0,0,0.85)]"
            >
              Take my case
            </a>
            <a
              href="#services"
              className="text-base font-semibold underline decoration-dotted underline-offset-4"
            >
              See what I take on
            </a>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto lg:max-w-none lg:w-5/12 rounded-xl border-4 border-black shadow-[12px_12px_0_0_rgba(0,0,0,0.85)] overflow-hidden relative bg-white">
          <span className="staple staple-tl" aria-hidden="true" />
          <span className="staple staple-tr" aria-hidden="true" />
          <picture>
            <source srcSet="/call-os3.webp" type="image/webp" />
            <img
              src="/call-os3.jpg"
              width="900"
              height="1365"
              alt="Parody lawyer billboard: Os in sunglasses, a pinstripe suit and a paisley tie, pointing at you. It reads: In vibe trouble? Better Call Os!"
              className="w-full h-auto block"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
