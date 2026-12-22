import { CASES, EVIDENCE } from '../content'

function ExternalLink({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold underline decoration-dotted underline-offset-4"
    >
      {label}
    </a>
  )
}

function CaseCard({ file, lead }) {
  return (
    <article className={`relative border-2 border-black bg-white p-6 shadow-[6px_6px_0_0_rgba(0,0,0,0.85)] ${lead ? 'lg:col-span-3' : ''}`}>
      <span className="staple staple-tl" aria-hidden="true" />
      <p className="font-semibold text-os-red">
        Case #{file.code}: {file.status}
      </p>
      <h3 className={`mt-1 font-display ${lead ? 'text-4xl' : 'text-2xl'}`}>{file.title}</h3>
      <p className="mt-1 text-zinc-700">
        <strong className="font-semibold text-zinc-900">{file.client}.</strong> {file.about}
      </p>
      <dl className={`mt-4 grid gap-4 ${lead ? 'text-lg md:grid-cols-3 md:gap-8' : ''}`}>
        <div>
          <dt className="font-semibold">The crime</dt>
          <dd>{file.crime}</dd>
        </div>
        <div>
          <dt className="font-semibold">The work</dt>
          <dd>{file.work}</dd>
        </div>
        <div>
          <dt className="font-semibold text-os-red">Verdict</dt>
          <dd className="font-semibold">{file.verdict}</dd>
        </div>
      </dl>
      {file.footnote && <p className="mt-4 text-sm italic text-zinc-700">{file.footnote}</p>}
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
        {file.links.map((link) => (
          <ExternalLink key={link.href} {...link} />
        ))}
      </p>
    </article>
  )
}

export default function CaseFiles() {
  return (
    <section className="bg-os-yellow paper-texture border-t-4 border-black py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center gap-5">
          <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide">Case files</h2>
          <p className="real-stamp">Actually real</p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {CASES.map((file, index) => (
            <CaseCard key={file.code} file={file} lead={index === 0} />
          ))}
        </div>

        <h3 className="mt-12 font-display text-2xl uppercase">Also in evidence</h3>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {EVIDENCE.map(({ title, text, joke, link }) => (
            <article key={title} className="border-2 border-black bg-white p-5">
              <h4 className="font-display text-xl">{title}</h4>
              <p className="mt-1">{text}</p>
              <p className="mt-2 italic">{joke}</p>
              <p className="mt-3">
                <ExternalLink {...link} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
