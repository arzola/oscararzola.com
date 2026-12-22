const TESTIMONIALS = [
  {
    quote:
      "I wanted a Tinder for dogs. The agent gave me a Tinder for cats with a 404 on every profile. Os salvaged it. Now it's a Tinder for dogs AND cats.",
    author: 'Satisfied Client, Probably',
  },
  {
    quote: 'Os fixed our 500-line useEffect chain. Now I can finally sleep at night.',
    author: 'Paid Actor, Unpaid',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-zinc-100 border-t-4 border-black py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide">What they say</h2>
        <p className="mt-2 text-zinc-700">
          Dramatized for television. The cases above are real. These people are not.
        </p>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {TESTIMONIALS.map(({ quote, author }) => (
            <figure key={author}>
              <blockquote className="testimonial-bubble">&ldquo;{quote}&rdquo;</blockquote>
              <figcaption className="testimonial-author">{author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
