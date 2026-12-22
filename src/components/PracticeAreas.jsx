import { PRACTICE_AREAS } from '../content'

export default function PracticeAreas() {
  return (
    <section className="bg-white border-t-4 border-black py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide">
          Other practice areas
        </h2>
        <ul className="mt-6 divide-y-2 divide-zinc-200">
          {PRACTICE_AREAS.map(({ title, joke, text }) => (
            <li key={title} className="grid gap-1 py-5 md:grid-cols-[2fr_3fr] md:gap-8">
              <h3 className="font-display text-2xl">{title}</h3>
              <div>
                <p className="text-lg font-semibold text-os-red">{joke}</p>
                <p className="mt-1 text-zinc-700">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
