export const EMAIL_LINK =
  'mailto:vibe@oscararzola.com?subject=' + encodeURIComponent('I have a case for you')

export const SERVICES = [
  {
    title: 'Apps & SaaS',
    replaces: 'Replaces: the app guy, and the other app guy for Android.',
    text: 'Mobile apps, web platforms and the backends behind them, from first version to rescue mission.',
    proof: 'SimplyFile, MotaMeet, Desafío de Hábitos, Vibe Trivia',
  },
  {
    title: 'Workflows & integrations',
    replaces: 'Replaces: the person who copies things between tabs.',
    text: 'Your forms, payments, ads, reports and AI agents, finally on speaking terms.',
    proof: 'Immigria, Meta Ads connector',
  },
  {
    title: 'CRMs & internal tools',
    replaces: 'Replaces: the spreadsheet only one guy understands.',
    text: 'Intake, admin panels and back offices shaped around how you actually work.',
    proof: 'SimplyFile, the Desafío de Hábitos admin app',
  },
  {
    title: 'Website migrations',
    replaces: 'Replaces: the website guy, who is on vacation.',
    text: 'Off WordPress or Joomla, onto Statamic or fully static. Then your AI handles the small changes.',
    proof: 'Immigria',
  },
]

export const CASES = [
  {
    wide: true,
    code: '301',
    status: 'Moved Permanently',
    title: 'From Joomla to heaven',
    client: 'Immigria',
    about: 'Immigration consultancy, Montréal',
    crime:
      'Joomla, with a crowd of third-party integrations, intake forms and a CRM that all needed to talk to each other.',
    work: 'Moved to Statamic in English, French and Spanish, behind Cloudflare. The integrations and forms made it across, connected to the CRM they already use.',
    verdict:
      'They help people relocate. We relocated their website. The site has been granted permanent residency.',
    links: [{ label: 'immigria.com', href: 'https://immigria.com' }],
  },
  {
    code: '408',
    status: 'Request Timeout',
    title: 'The slow and boring app',
    client: 'MotaMeet',
    about: 'Meet people through shared interests',
    crime: 'Slow. And worse, boring.',
    work: 'Rebuilt as a maintainable Kotlin Multiplatform app, deployed to Laravel Cloud.',
    verdict: 'Rehabilitated. Now making friends.',
    links: [{ label: 'motameet.com', href: 'https://motameet.com' }],
  },
  {
    code: '426',
    status: 'Upgrade Required',
    title: 'The People v. Sitting Down',
    client: 'Desafío de Hábitos',
    about: 'Corporate wellness game by Ingenia Nutrición',
    crime: 'A React Native app that needed to get in shape, and an office that did too.',
    work: 'Ported to Kotlin Multiplatform, with a step counter, Apple Health and Health Connect, plus a custom iOS admin app that configures everything.',
    verdict: 'Sentenced to 10,000 steps a day. The app got in shape too.',
    links: [
      { label: 'desafiohabitos.com', href: 'https://desafiohabitos.com' },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/desaf%C3%ADo-de-h%C3%A1bitos/id1344333965',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=mx.icode.dpcoach',
      },
    ],
  },
  {
    code: '413',
    status: 'Payload Too Large',
    title: 'The People v. Elementor',
    client: 'King & Lords',
    about: 'Luxury pocket squares, Montréal',
    crime:
      'A tiny square of fabric, buried under a page builder. Nobody opens a store because they love dragging blocks.',
    work: 'Elementor out. Rebuilt in French, English and Spanish on WordPress with Roots Sage, Composer and WooCommerce.',
    verdict: 'Super fast, easy to use, beautiful. WordPress was innocent all along.',
    footnote:
      'Yes, counsel wears a pocket square. No, counsel was not paid in pocket squares.',
    links: [{ label: 'kingandlords.ca', href: 'https://kingandlords.ca' }],
  },
  {
    wide: true,
    code: '102',
    status: 'Processing',
    title: 'Fake lawyer builds software for real lawyers',
    client: 'SimplyFile',
    about: 'My own case management platform for immigration law firms, built with Immigria',
    crime:
      'Every case scattered across a shared drive, an inbox, a spreadsheet, a chat and one very important sticky note.',
    work: 'Building one place for cases, deadlines, documents, messages and each client’s whole history. Immigria came for a website and stayed to build a product.',
    verdict: 'Still in session. The sticky note has agreed to testify.',
    links: [{ label: 'mysimplyfile.com', href: 'https://mysimplyfile.com' }],
  },
]

export const EVIDENCE = [
  {
    title: 'Vibe Trivia',
    text: 'Live trivia on any topic, played on phones. Any MCP-capable AI can write the questions.',
    joke: 'The defendant built this voluntarily.',
    link: { label: 'vibe-trivia.com', href: 'https://vibe-trivia.com' },
  },
  {
    title: 'Meta Ads connector for Looker Studio',
    text: 'Built for Straltera, open source. Pulls ad spend and purchase value from Meta into Looker Studio reports.',
    joke: 'We followed the money.',
    link: {
      label: 'See the code on GitHub',
      href: 'https://github.com/arzola/meta-ads-looker-studio-connector',
    },
  },
]

export const PRACTICE_AREAS = [
  {
    title: 'Vibe-code rescue',
    joke: "Your AI wrote it. I'll make it talk.",
    text: 'Audits, refactors, tests and an honest report on what is salvageable.',
  },
  {
    title: 'AI agents, MCP & harnesses',
    joke: 'Your agent has the right to remain silent. Mine has evals.',
    text: 'MCP servers, agent workflows and the guardrails that keep them in line.',
  },
  {
    title: 'Kotlin Multiplatform',
    joke: 'One codebase, two app stores, zero alibis.',
    text: 'Also admitted to practice in Flutter and React Native.',
  },
  {
    title: 'WordPress & H5P',
    joke: 'Cold cases reopened.',
    text: 'WordPress core contributor and H5P community maintainer. Old projects still get a defense.',
  },
  {
    title: 'Laravel & PHP',
    joke: 'Two-thousand-line controllers, tried and sentenced.',
    text: 'Architecture, refactors, bug hunts and tests.',
  },
]

export const RELOCATION_STEPS = [
  {
    name: 'Case review',
    title: 'You tell me everything.',
    text: 'What you have, what hurts, and whether it should move at all.',
  },
  {
    name: 'New identity',
    title: 'Your site gets a new life story.',
    text: 'Static for simple sites. Statamic if you want an admin panel.',
  },
  {
    name: 'Safe passage',
    title: 'Nobody gets left behind.',
    text: 'Content, URLs, redirects and SEO all come along.',
  },
  {
    name: 'New life',
    title: 'You sleep at night.',
    text: 'Fast, on Cloudflare where it fits, with no plugin updates at 2 a.m.',
  },
]
