# Site refresh: build plan

**Goal:** build the page in `docs/superpowers/specs/2026-12-22-you-dont-need-a-guy-design.md`.

**Architecture:** one component per section, shared copy in `src/content.js`, and
the demo's rules in a pure reducer (`src/demo/demoState.js`) that knows nothing
about React. No new dependencies.

**Rules:** no invented results; nothing pushed without Os's say-so.

## Tasks

- [x] **1. Demo rules.** `initialState`, `REQUESTS`, `reducer(state, action)`,
  `previewSite(state)`. Actions: `pick`, `approve`, `discard`, `object`.
  Tests in `src/demo/demoState.test.js`, run with `npm test`.
- [x] **2. Page sections.** Hero, Demo, WhoDoesWhat, Relocation, CaseFiles,
  PracticeAreas, Testimonials, Contact, Countdown. `App.jsx` only assembles them.
- [x] **3. Finish.** Page title and sharing text, reduced motion, focus styles.
- [x] **4. Check.** Tests, lint, build, and the full demo in a browser at phone
  and desktop widths.

## Cases the tests must cover

- Approve, discard or object with nothing to act on changes nothing.
- A preview never changes the live site.
- Two approvals then two objections return to the original site, newest first.
- A change already live cannot be requested twice, but can after a rollback.
- An objection during a preview keeps the preview.
