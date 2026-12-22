import { useReducer } from 'react'
import { findRequest, initialState, previewSite, reducer, REQUESTS } from '../demo/demoState'

const BUTTON =
  'rounded-md border-2 border-black px-4 py-2.5 text-sm font-semibold uppercase tracking-wide aria-disabled:opacity-40 aria-disabled:cursor-not-allowed'

// Buttons stay focusable when unavailable, so keyboard users don't lose their
// place. The reducer ignores actions that don't apply.
function ActionButton({ available, className, ...props }) {
  return (
    <button type="button" aria-disabled={!available} className={`${BUTTON} ${className}`} {...props} />
  )
}

function statusMessage({ pending, record }) {
  if (pending) return findRequest(pending).reply
  const last = record.at(-1)
  if (!last) return 'Pick a request. I promise not to put you on hold.'
  return last.type === 'approved'
    ? "It's live. Changed your mind? Object."
    : 'Sustained. Change reversed.'
}

export default function Demo() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { pending, applied, record } = state
  const site = previewSite(state)

  return (
    <section id="demo" className="bg-zinc-100 border-t-4 border-black py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide">
          Your website, minus the guy
        </h2>
        <p className="mt-2 max-w-2xl text-lg">
          Once I move your site, you tell your AI what to change. Try it.
        </p>
        <p className="mt-1 text-zinc-700">Dramatization. No real websites were harmed.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-start">
          <div className="border-2 border-black bg-white p-5 shadow-[6px_6px_0_0_rgba(0,0,0,0.85)]">
            <p className="font-semibold">You, talking to your AI:</p>
            <div className="mt-3 flex flex-col items-stretch gap-2">
              {REQUESTS.map(({ id, label }) => {
                const isLive = applied.some((change) => change.id === id)
                return (
                  <button
                    key={id}
                    type="button"
                    aria-disabled={isLive}
                    aria-pressed={pending === id}
                    onClick={() => dispatch({ type: 'pick', id })}
                    className="rounded-md border-2 border-zinc-300 px-4 py-3 text-left hover:border-black aria-pressed:border-black aria-pressed:bg-os-yellow aria-disabled:cursor-not-allowed aria-disabled:border-zinc-300 aria-disabled:text-zinc-500"
                  >
                    &ldquo;{label}&rdquo;{isLive && ' (live)'}
                  </button>
                )
              })}
            </div>

            <p role="status" className="mt-4 min-h-14 rounded-md bg-zinc-900 px-4 py-3 text-zinc-50">
              {statusMessage(state)}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <ActionButton available={Boolean(pending)} className="bg-green-700 text-white" onClick={() => dispatch({ type: 'approve' })}>
                Approve
              </ActionButton>
              <ActionButton available={Boolean(pending)} className="bg-white" onClick={() => dispatch({ type: 'discard' })}>
                Discard
              </ActionButton>
              <ActionButton available={applied.length > 0} className="bg-os-red text-white" onClick={() => dispatch({ type: 'object' })}>
                Objection!
              </ActionButton>
            </div>
          </div>

          <div>
            <div className={`border-2 bg-white ${pending ? 'border-dashed border-os-red' : 'border-black'}`}>
              <div className={`flex justify-between gap-3 px-4 py-2 text-sm font-semibold text-white ${pending ? 'bg-os-red' : 'bg-zinc-900'}`}>
                <span>taqueria-el-commit.example</span>
                <span>{pending ? 'Preview, not live yet' : 'Live'}</span>
              </div>
              {site.notice && (
                <p className="bg-os-yellow px-4 py-2 text-center font-semibold">{site.notice}</p>
              )}
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200 px-5 py-4">
                <span className="font-script text-2xl">Taquería El Commit</span>
                <span className="font-semibold">{site.phone}</span>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-8">
                <div>
                  <p className="font-display text-2xl">Tacos al pastor</p>
                  <p className="text-zinc-600">No merge conflicts. Extra pineapple.</p>
                </div>
                <p className="font-display text-3xl whitespace-nowrap">
                  {site.salePrice ? (
                    <>
                      <s className="text-xl text-zinc-500">{site.price}</s>{' '}
                      <span className="text-os-red">{site.salePrice}</span>
                    </>
                  ) : (
                    site.price
                  )}
                </p>
              </div>
            </div>

            <h3 className="mt-6 font-semibold">The record</h3>
            {record.length === 0 ? (
              <p className="mt-1 text-zinc-600">Nothing on the record yet.</p>
            ) : (
              <ol className="mt-1 max-h-40 list-decimal space-y-1 overflow-y-auto pl-6" tabIndex={0} aria-label="The record">
                {record.map(({ id, type }, index) => (
                  <li key={index}>
                    {findRequest(id).label}:{' '}
                    <strong className="font-semibold">
                      {type === 'approved' ? 'approved' : 'reversed'}
                    </strong>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>

        <p className="mt-8 text-lg">
          Meanwhile, the old way:{' '}
          <strong className="font-semibold">7 emails, 2 guys, 1 invoice.</strong>
        </p>
      </div>
    </section>
  )
}
