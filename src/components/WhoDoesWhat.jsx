const PROMISES = [
  'Your AI only reaches your site.',
  'It edits content, not code.',
  'Nothing goes live until you approve it.',
  'Every content change is on the record and can be rolled back.',
]

export default function WhoDoesWhat() {
  return (
    <section className="bg-os-yellow paper-texture border-t-4 border-black py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide">
          Small stuff, big stuff
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="border-2 border-black bg-white p-6">
            <h3 className="font-display text-2xl uppercase">Tell your AI</h3>
            <p className="mt-2 text-lg">Text, photos, prices, new pages.</p>
            <p className="mt-2 text-zinc-700">Preview it, approve it, undo it.</p>
          </div>
          <div className="border-2 border-black bg-os-red p-6 text-white">
            <h3 className="font-display text-2xl uppercase">Call Os</h3>
            <p className="mt-2 text-lg">Bookings, CRMs, payments, weird integrations.</p>
            <p className="mt-2">I drive the agents. I answer for what they do.</p>
          </div>
        </div>

        <h3 className="mt-10 font-display text-2xl uppercase">The terms, in actual words</h3>
        <ul className="mt-3 grid list-disc gap-x-8 gap-y-2 pl-5 text-lg md:grid-cols-2">
          {PROMISES.map((promise) => (
            <li key={promise}>{promise}</li>
          ))}
        </ul>
        <p className="mt-3">
          Fine print: rollback covers content, not form submissions or orders.
        </p>
        <p className="mt-6 inline-block bg-black px-4 py-2 font-semibold text-os-yellow">
          AI-managed websites: now taking first clients
        </p>
      </div>
    </section>
  )
}
