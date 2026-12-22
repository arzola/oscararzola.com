import { SERVICES } from '../content'

export default function Services() {
  return (
    <section id="services" className="bg-zinc-900 text-zinc-50 border-t-4 border-black py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide">
          Cases I take
        </h2>
        <ul className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {SERVICES.map(({ title, replaces, text, proof }) => (
            <li key={title} className="border-t-2 border-os-yellow pt-4">
              <h3 className="font-display text-2xl text-os-yellow">{title}</h3>
              <p className="mt-1 text-lg font-semibold">{replaces}</p>
              <p className="mt-1 text-zinc-300">{text}</p>
              <p className="mt-2 text-sm text-zinc-300">Exhibit: {proof}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
