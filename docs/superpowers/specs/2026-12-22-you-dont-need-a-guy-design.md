# "You don't need a guy": site refresh

Status: approved by Os, 2026-12-22

## Update after first review (overrides the sections below where they differ)

Os also builds apps, SaaS, CRMs, workflows and integrations, so migrations are
now one of four services instead of the headline.

- Banner "Website guy. App guy. CRM guy. Spreadsheet guy.", then the headline
  "You don't need four guys." and "You need one guy. Hi, I'm Os."
- New "Cases I take" section after the hero, each service tied to real work.
- Case files move up, before the demo. The demo, who does what and the
  relocation program now explain the website service.
- "Now taking first clients" applies only to AI-managed websites.
- Immigria: Os connected the site to the CRM they already use. Os did not build
  the CRM, and the page must not suggest it.
- New Case #102, Processing: SimplyFile (mysimplyfile.com), a case management
  platform for immigration law firms that Os owns and is building with Immigria. Full width, last, and
  shown as in progress. It is the exhibit for CRMs.

## Intent

Sell professional migrations from WordPress to Statamic or static sites. After
the move, clients make everyday changes themselves by asking an AI. Os handles
the complex features and integrations by driving the agents.

Keep the "Better Call Os!" parody, update the skills, and put real work next to
the jokes.

**Visitor:** someone who owns a WordPress site and is tired of needing a chain
of people to change it.
**What they should do:** email Os about getting their site out.

## Goals

- Migration is clear from the first screen.
- The visitor understands the split: small changes = their AI, big ones = Os.
- Real credentials and projects are visible and easy to tell from the jokes.
- Funnier than today.

## Non-goals

- A real MCP server, client login or live site editing (phase 2).
- A public "court record" of this site's changes (phase 2).
- A contact form, a Spanish version, or a visual redesign.

## Must not happen

- Presenting the AI editing as a proven service with existing clients.
- Trashing WordPress. Os contributes to it, and some sites should stay on it.
- Invented results that could be mistaken for real ones.

## Approaches

1. **The pitch (picked by Os):** new copy, real projects, scripted demo.
   Quickest and safe, but the demo is simulated.
2. **The site is the proof:** this site also runs on the workflow, with a public
   change history. Strongest evidence, but needs the MCP workflow first.
3. **Open sandbox:** visitors connect their own AI to a demo site. Impressive,
   but needs limits, moderation and resets.

Build 1 so it can grow into 2.

## The page, top to bottom

### 1. Hero

Keep the poster, yellow paper, marquee and REC light.

- Banner: "Need to change one phone number on your website?"
- Headline: **"You don't need a guy."**
- Under it: "You need one guy, once. Hi, I'm Os."
- Body: "I move WordPress sites to Statamic or fully static. After that, you
  tell your AI what to change. The site is a joke. The migrations are not."
- Button: **"Get my site out"** (goes to contact)
- Second link: "See how it works" (goes to the demo)
- Badge: "WordPress core contributor · H5P community maintainer"

### 2. The demo: "Tell it what to change"

A small fake business site beside a chat panel. Visible label:
"Dramatization. No real websites were harmed."

- Three preset requests, as buttons:
  1. "Change our phone number"
  2. "We're closed on Monday"
  3. "Put the tacos on sale"
- Picking one shows a preview, clearly marked as not live yet.
- **Approve** applies it and adds an entry to "The record".
- **Discard** drops it.
- **"Objection!"** rolls back the latest change and logs it as
  "Sustained. Change reversed."
- Below, the old way: "Meanwhile, the old way: 7 emails, 2 guys, 1 invoice."

### 3. Who does what

| Tell your AI | Call Os |
|---|---|
| Text, photos, prices, new pages | Bookings, CRMs, payments, weird integrations |
| Preview it, approve it, undo it | I drive the agents. I answer for what they do. |

The safety terms, in plain words:

- Your AI only reaches your site.
- It edits content, not code.
- Nothing goes live until you approve it.
- Every content change is on the record and can be rolled back. (Form
  submissions and orders are not part of that.)

Status line: **"Now taking first clients."**

### 4. Website relocation program

1. **Case review:** what you have, and whether it should move at all.
2. **New identity:** static for simple sites, Statamic if you want an admin panel.
3. **Safe passage:** content, URLs, redirects and SEO come along.
4. **New life:** fast, on Cloudflare where it fits, no plugin updates at 2 a.m.

Honesty box: "I help build WordPress. I'll also tell you when you don't need it,
and when you do. Big stores and membership sites often should stay."

### 5. Case files (real)

Stamped "ACTUALLY REAL". Each has the crime, the work and the verdict.

- **Case #301, Moved Permanently: "From Joomla to heaven."** The lead case,
  shown larger than the others. Immigria (immigria.com), an immigration
  consultancy in Montréal. *The crime:* Joomla, with a crowd of third-party
  integrations, intake forms and a CRM all needing to talk to each other.
  *The work:* moved to Statamic in English, French and Spanish, behind
  Cloudflare, with the integrations, forms and CRM brought along. *Verdict:*
  "They help people relocate. We relocated their website. The site has been
  granted permanent residency."
- **Case #408, Request Timeout: "The slow and boring app."** MotaMeet
  (motameet.com), which helps people meet through shared interests. *The crime:*
  slow, and worse, boring. *The work:* rebuilt as a maintainable Kotlin
  Multiplatform app, deployed to Laravel Cloud. *Verdict:* "Rehabilitated. Now
  making friends."
- **Case #426, Upgrade Required: "The People v. Sitting Down."** Desafío de
  Hábitos (desafiohabitos.com), a corporate wellness app by Ingenia Nutrición
  where coworkers compete on healthy habits. *The crime:* a React Native app
  that needed to get in shape, and an office that did too. *The work:* ported to
  Kotlin Multiplatform, with a step counter, Apple Health and Health Connect,
  and a custom iOS admin app that configures everything. *Verdict:* "Sentenced
  to 10,000 steps a day. The app got in shape too." Links to the site, the App
  Store and Google Play.
- **Case #413, Payload Too Large: "The People v. Elementor."** King & Lords
  (kingandlords.ca), luxury pocket squares from Montréal. *The crime:* a tiny
  square of fabric, buried under a page builder. "Nobody opens a store because
  they love dragging blocks." *The work:* removed Elementor and rebuilt in
  French, English and Spanish on WordPress with Roots Sage, Composer and
  WooCommerce. *Verdict:* "Super fast, easy to use, beautiful. WordPress was
  innocent all along." *Footnote:* "Yes, counsel wears a pocket square. No,
  counsel was not paid in pocket squares."

The first case proves the migration offer. It came from Joomla, so the page never
calls it a WordPress migration. King & Lords
backs up the honesty box: it stayed on WordPress. MotaMeet and Desafío de Hábitos
prove the Kotlin Multiplatform work.

Layout: Immigria full width, the other three in a row below (stacked on phones).

**Also in evidence** (two smaller cards):

- **Vibe Trivia** (vibe-trivia.com). Live trivia on any topic, played on phones.
  Any MCP-capable AI can write the questions. "The defendant built this
  voluntarily."
- **Meta Ads connector for Looker Studio**, built for Straltera. Open source;
  links to github.com/arzola/meta-ads-looker-studio-connector. Pulls ad spend
  and purchase value from Meta into Looker Studio reports. "We followed the
  money."

### 6. Other practice areas

- **Vibe-code rescue:** "Your AI wrote it. I'll make it talk."
- **AI agents, MCP and harnesses:** "Your agent has the right to remain silent.
  Mine has evals."
- **Kotlin Multiplatform:** "One codebase, two app stores, zero alibis. Also
  admitted to practice in Flutter and React Native."
- **WordPress and H5P:** "Cold cases reopened. Old projects still get a defense."
- **Laravel and PHP:** "Two-thousand-line controllers, tried and sentenced."

### 7. Dramatized testimonials

The invented case files are gone. Keep two testimonials, under "Dramatized for
television", with obviously fake names such as "Satisfied Client, Probably"
instead of believable ones such as "CTO, Agency".

### 8. Contact

- "Tell me your site's address and what drives you crazy about it."
- vibe@oscararzola.com, with a prefilled subject about moving a site.
- Hotline becomes **(500) 404-VIBE**, matching the poster.

### Small joke

The countdown starts at 90 seconds. At zero: "Offer expired. Just kidding, it's
a website." It does not restart.

## How it gets built

- Same stack (React, Vite, Tailwind, Cloudflare Pages), no new dependencies.
- Split the single page file into one component per section.
- Keep the demo's rules (preview, approve, discard, roll back) in a plain
  function apart from the display, tested with Node's built-in test runner.
  Phase 2 can then replace the scripted part.
- The demo works by keyboard, announces changes to screen readers and stacks on
  phones. Flashing and motion stop for visitors who ask for reduced motion.
- Update the page title, description and sharing text to lead with migrations.

## Done when

- Tests, lint and build pass.
- The page and full demo are checked in a browser at phone and desktop widths.
- Every real claim is something Os has confirmed.

Pushing to `main` may publish the site, so nothing is pushed without Os's say-so.

## Calls made while writing, for Os to check

- Migrations lead; vibe-code rescue moves to other practice areas.
- The demo uses preset requests, not a free text box that would fake
  understanding.
- The demo's business is a taco shop.
- The poster stays, even though it says "Vibe Code Fixer".
- The crime quiz and "have your agent call my agent" wait for later.
- Immigria is named and linked. The residency joke is about the website only,
  never about its clients or their immigration results.
- Desafío de Hábitos is named and linked, credited to Ingenia Nutrición.
- King & Lords is named and linked. The footnote is a joke for Os to confirm.
- Straltera is named without a link, because its homepage still shows WordPress
  placeholder content.
- No speed or sales figures, because none have been provided.
