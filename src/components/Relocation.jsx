import { RELOCATION_STEPS } from '../content'

export default function Relocation() {
  return (
    <section className="bg-zinc-900 text-zinc-50 border-t-4 border-black py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide">
          Website relocation program
        </h2>
        <ol className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {RELOCATION_STEPS.map(({ name, title, text }, index) => (
            <li key={name} className="border-t-2 border-os-yellow pt-4">
              <h3 className="font-semibold text-os-yellow">
                {index + 1}. {name}
              </h3>
              <p className="mt-1 text-lg font-semibold">{title}</p>
              <p className="mt-1 text-zinc-300">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 bg-os-yellow p-6 text-zinc-900">
          <p className="font-script text-2xl">Full disclosure</p>
          <p className="mt-2 max-w-3xl text-lg">
            I help build WordPress. I&apos;ll also tell you when you don&apos;t need it, and
            when you do. Big stores and membership sites often should stay.
          </p>
        </div>
      </div>
    </section>
  )
}
