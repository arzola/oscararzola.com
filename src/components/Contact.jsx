import { EMAIL_LINK } from '../content'

export default function Contact() {
  return (
    <section id="contact" className="bg-zinc-900 text-zinc-50 border-t-4 border-black py-14">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-os-yellow">
          Call Os now!
        </h2>
        <p className="mt-4 text-xl">
          Tell me what you need built, connected, moved or rescued, and what drives you
          crazy about it today. I&apos;ll reply with options and a rough plan.
        </p>
        <a
          href={EMAIL_LINK}
          className="mt-6 inline-block max-w-full break-words rounded-md border-2 border-os-yellow bg-os-red px-6 py-4 text-lg sm:text-xl font-semibold text-white"
        >
          vibe@oscararzola.com
        </a>
        <p className="mt-8 text-lg">
          Fake hotline: <span className="font-semibold text-os-yellow">(500) 404-VIBE</span>
        </p>
        <p className="mt-1 text-zinc-400">
          Not an actual phone line. Please don&apos;t call, your phone deserves better.
        </p>
      </div>
    </section>
  )
}
