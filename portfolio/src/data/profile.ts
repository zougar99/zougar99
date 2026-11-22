export type Link = {
  label: string
  href: string
  handle?: string
  note?: string
  brand?: string
}

export type Profile = {
  username: string
  name: string
  tagline: string
  bio: string
  location: string
  avatar: string
  roles: string[]
  links: Link[]
}

export const GITHUB_USER = 'zougar99'

/**
 * Everything here is content from the profile README, kept in one place so the
 * site keeps working even if the GitHub API is rate-limited or offline.
 */
export const profile: Profile = {
  username: GITHUB_USER,
  name: 'WerList99',
  tagline: 'Fix it, automate it, write about it.',
  bio:
    'I build privacy-first Firefox add-ons and Python desktop tools, then write about Windows performance and the things I automate along the way.',
  location: 'Morocco',
  avatar: 'https://avatars.githubusercontent.com/u/245860205?v=4',
  roles: [
    'Firefox Extension Developer',
    'Python Desktop App Developer',
    'Tech Blogger',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/zougar99', handle: '@zougar99' },
    { label: 'Telegram', href: 'https://t.me/werlist99', handle: '@werlist99', brand: '#2CA5E0' },
    {
      label: 'Tech blog',
      href: 'https://werlist99.blogspot.com/',
      handle: 'werlist99.blogspot.com',
      brand: '#FF5722',
    },
    {
      label: 'Firefox Add-ons',
      href: 'https://addons.mozilla.org/en-US/firefox/user/19705561/',
      handle: 'Mozilla AMO',
      brand: '#FF7139',
    },
    {
      label: 'Extensions Hub',
      href: 'https://extefw99.blogspot.com/',
      handle: 'extefw99.blogspot.com',
      brand: '#4285F4',
    },
  ],
}

export type SkillGroup = {
  title: string
  blurb: string
  icon: 'extensions' | 'blog' | 'python' | 'opensource'
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Firefox Extensions',
    blurb: 'Privacy tools, productivity add-ons and browser utilities published on Mozilla AMO.',
    icon: 'extensions',
    items: ['WebExtensions', 'Manifest V3', 'AMO publishing', 'JavaScript', 'HTML/CSS'],
  },
  {
    title: 'Python Development',
    blurb: 'Desktop applications with CustomTkinter and PySide/PyQt, plus automation scripts and tooling.',
    icon: 'python',
    items: ['Python 3', 'CustomTkinter', 'PySide6 / PyQt', 'asyncio', 'packaging'],
  },
  {
    title: 'Tech Blogging',
    blurb: 'Windows optimisation guides, troubleshooting tutorials, software reviews and productivity tips.',
    icon: 'blog',
    items: ['Blogger', 'SEO', 'Technical writing', 'Content marketing'],
  },
  {
    title: 'Open Source',
    blurb: 'Sharing tools, scripts and projects on GitHub, and contributing back to the developer community.',
    icon: 'opensource',
    items: ['GitHub', 'Documentation', 'Automation scripts', 'Community'],
  },
]

export type StackItem = { name: string; color: string; short: string }

export const stack: { title: string; items: StackItem[] }[] = [
  {
    title: 'Languages & frameworks',
    items: [
      { name: 'Python', color: '#3776AB', short: 'py' },
      { name: 'Algorithms & DS', color: '#6366F1', short: '{}' },
      { name: 'JavaScript', color: '#F7DF1E', short: 'JS' },
      { name: 'HTML5', color: '#E34F26', short: 'H5' },
      { name: 'CSS3', color: '#1572B6', short: 'C3' },
      { name: 'JSON', color: '#1F2937', short: '{}' },
      { name: 'Markdown', color: '#334155', short: 'M' },
    ],
  },
  {
    title: 'Tools & platforms',
    items: [
      { name: 'WebExtensions', color: '#FF7139', short: '🦊' },
      { name: 'Windows', color: '#0078D6', short: '⊞' },
      { name: 'Git', color: '#F05032', short: '⎇' },
      { name: 'GitHub', color: '#24292F', short: '⌂' },
      { name: 'VS Code', color: '#007ACC', short: '⌘' },
      { name: 'Blogger', color: '#FF5722', short: 'B' },
    ],
  },
  {
    title: 'Messaging & APIs',
    items: [
      { name: 'SMTP', color: '#DD4B39', short: '@' },
      { name: 'Telegram API', color: '#2CA5E0', short: '✈' },
      { name: 'WhatsApp API', color: '#25D366', short: '✆' },
      { name: 'Twilio', color: '#F22F46', short: 'T' },
    ],
  },
]

export type FeaturedProject = {
  name: string
  href: string
  description: string
  tech: string
  meta: string
  accent: string
  emoji: string
  repo?: string
  cta: string
}

export const featured: FeaturedProject[] = [
  {
    name: 'OmniSend Pro',
    href: 'https://github.com/zougar99/omnisend-pro',
    description:
      'Multi-channel bulk messaging — email over SMTP plus WhatsApp, SMS and Telegram from a single queue, with throttling and delivery reports.',
    tech: 'Python',
    meta: 'Flagship build',
    accent: '#3B82F6',
    emoji: '🚀',
    repo: 'omnisend-pro',
    cta: 'Open on GitHub',
  },
  {
    name: 'Firefox Extensions',
    href: 'https://addons.mozilla.org/en-US/firefox/user/19705561/',
    description:
      'WebExtensions published on Mozilla AMO — privacy tools, productivity add-ons and browser utilities.',
    tech: 'JavaScript',
    meta: 'Published on AMO',
    accent: '#FF7139',
    emoji: '🦊',
    cta: 'View on AMO',
  },
  {
    name: 'Tech Blog',
    href: 'https://werlist99.blogspot.com/',
    description:
      'Windows optimization guides, troubleshooting tutorials, software reviews and productivity tips.',
    tech: 'Blogger',
    meta: 'werlist99.blogspot.com',
    accent: '#FF5722',
    emoji: '✍️',
    cta: 'Read the blog',
  },
  {
    name: 'Extensions Hub',
    href: 'https://extefw99.blogspot.com/',
    description:
      'Firefox add-ons catalogue and documentation — what each extension does, how to install it and why it exists.',
    tech: 'Web',
    meta: 'extefw99.blogspot.com',
    accent: '#4285F4',
    emoji: '📦',
    cta: 'Browse the hub',
  },
]

export type Writing = {
  title: string
  href: string
  description: string
  tag: string
  emoji: string
}

export const writing: Writing[] = [
  {
    title: 'werlist99.blogspot.com',
    href: 'https://werlist99.blogspot.com/',
    description:
      'Windows optimisation guides, troubleshooting walkthroughs, software reviews and productivity tips — written from real fixing sessions.',
    tag: 'Tech blog',
    emoji: '✍️',
  },
  {
    title: 'Extensions Hub',
    href: 'https://extefw99.blogspot.com/',
    description:
      'A catalogue of my Firefox add-ons: what each one does, how to install it and the privacy choices behind it.',
    tag: 'Add-on catalogue',
    emoji: '🧩',
  },
  {
    title: 'Mozilla AMO profile',
    href: 'https://addons.mozilla.org/en-US/firefox/user/19705561/',
    description:
      'Every published extension, version history and reviews — the official listing on addons.mozilla.org.',
    tag: 'Firefox Add-ons',
    emoji: '🦊',
  },
]

export const facts = [
  { label: 'Currently working on', value: 'OmniSend Pro', hint: 'multi-channel messaging' },
  { label: 'Learning', value: 'Advanced Python', hint: 'asyncio · packaging' },
  { label: 'Interests', value: 'Algorithms & automation', hint: 'privacy-first tools' },
  { label: 'Fun fact', value: 'Automates anything twice', hint: 'rule of two' },
]

/* ------------------------------------------------------------------ */
/* About me, transcribed from the profile README                      */
/* ------------------------------------------------------------------ */
export type YamlEntry = {
  key: string
  value?: string
  list?: string[]
  map?: { key: string; value: string }[]
}

export const aboutYaml: YamlEntry[] = [
  { key: 'name', value: 'WerList99' },
  {
    key: 'roles',
    list: ['Firefox Extension Developer', 'Python Desktop App Developer', 'Tech Blogger'],
  },
  {
    key: 'connect',
    map: [
      { key: 'telegram', value: '@werlist99' },
      { key: 'tech_blog', value: 'werlist99.blogspot.com' },
      { key: 'firefox_addons', value: 'addons.mozilla.org / 19705561' },
      { key: 'extensions_hub', value: 'extefw99.blogspot.com' },
      { key: 'github', value: 'github.com/zougar99' },
    ],
  },
  {
    key: 'currently_working_on',
    list: [
      'OmniSend Pro (multi-channel messaging tool)',
      'Firefox WebExtensions for Mozilla AMO',
      'Windows optimization guides',
    ],
  },
  {
    key: 'interests',
    list: [
      'Algorithms & data structures',
      'Automation, scripting & developer tooling',
      'Privacy-focused browser extensions',
    ],
  },
  {
    key: 'learning',
    list: ['Advanced Python (asyncio, packaging)', 'Browser extension APIs & WebExtensions', 'SEO & content marketing'],
  },
  { key: 'fun_fact', value: 'I automate everything I do more than twice' },
]

export const listFromYaml = (key: string): string[] =>
  aboutYaml.find((entry) => entry.key === key)?.list ?? []
