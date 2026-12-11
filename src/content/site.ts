// All copy and links for the site live here, so updates never need a code change.
// Leave a link as an empty string until it is live; the site hides empty links.

export const profile = {
  name: 'Mohammed Shahnawaz',
  role: 'Full-stack developer',
  email: 'shahnawaz28april@gmail.com',
  whatsapp: 'https://wa.me/919602035868?text=Hi%20Shahnawaz%2C%20I%27d%20like%20to%20discuss%20a%20project.',
  upwork: 'https://www.upwork.com/freelancers/~010f79118513a7fb6d',
  github: 'https://github.com/imshn',
  linkedin: 'https://www.linkedin.com/in/iamshn/',
  timezone: 'UTC+5:30',
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  built: string[];
  stack: string[];
  live: string;
  code: string;
  image?: string;
  imageAlt?: string;
  spec?: { label: string; lines: string[] };
};

export const featured: Project[] = [
  {
    slug: 'makemine',
    name: 'MAKE MINE',
    kind: 'Shopify store',
    summary:
      'A complete online store for a vegan, cruelty-free beauty and fragrance brand, built from a blank Shopify theme to launch.',
    built: [
      'Custom theme sections, mega menu and product pages designed around the brand',
      'Wishlist, compare and a cart drawer with a free-shipping progress bar',
      'Shoppable videos, gift hampers and a newsletter discount flow',
    ],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'Theme customisation'],
    live: 'https://makemine.in',
    code: '',
    image: '/work/makemine.webp',
    imageAlt: 'MAKE MINE storefront home page showing the lipstick bag charm collection',
  },
  {
    slug: 'pitchgenie',
    name: 'PitchGenie',
    kind: 'AI SaaS product',
    summary:
      'An outreach platform that writes personalised cold emails and LinkedIn messages with AI, runs follow-up sequences and tracks every reply.',
    built: [
      'Lead upload and enrichment, AI email generation and reply analysis with OpenAI',
      'Multi-step sequences, a shared inbox over IMAP, and open and click tracking',
      'Teams, usage credits and subscription billing with Razorpay',
    ],
    stack: ['Next.js', 'TypeScript', 'Firebase', 'OpenAI', 'Razorpay'],
    live: '', // TODO: add https://pitchgenie.in once its SSL certificate is fixed
    code: '',
    spec: {
      label: 'pitchgenie / ai outreach',
      lines: ['generate → personalise → sequence', 'imap inbox · open + click tracking', 'credits · razorpay billing', 'team workspaces'],
    },
  },
  {
    slug: 'crypto-tracker',
    name: 'Crypto Portfolio Tracker',
    kind: 'Full-stack web app',
    summary:
      'A multi-portfolio crypto tracker with tax-lot accounting, so every buy and sell shows its true cost basis and realised profit.',
    built: [
      'Lot-level accounting engine for realised and unrealised profit and loss',
      'Live prices from CoinGecko and multiple portfolios per user',
      'Typed FastAPI backend with Clerk authentication and a hosted SQL database',
    ],
    stack: ['Next.js', 'FastAPI', 'Python', 'SQLModel', 'Clerk', 'PostgreSQL'],
    live: '', // TODO: add the live demo link
    code: '',
    spec: {
      label: 'portfolio / tax lots',
      lines: ['buy 0.50 BTC  lot #14', 'sell 0.20 BTC  ← lot #14', 'realised p&l  calculated per lot', 'prices  coingecko · live'],
    },
  },
  {
    slug: 'sable',
    name: 'Sable',
    kind: 'Real-time chat app',
    summary:
      'A private messaging app with end-to-end encryption: the server relays messages but never sees what they say.',
    built: [
      'Messages, photos, files and voice notes encrypted on the device with AES-256-GCM',
      'Peer-to-peer video calls over WebRTC, group chats, reactions and read receipts',
      'Passkey sign-in, push notifications and a Socket.IO relay scaled with Redis',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Socket.IO', 'WebRTC', 'Redis'],
    live: '', // TODO: add https://sable-chat.vercel.app once the project is unpaused
    code: 'https://github.com/imshn/sable',
    spec: {
      label: 'sable / end-to-end encrypted',
      lines: ['aes-256-gcm  per conversation', 'webrtc  p2p video calls', 'passkeys  webauthn sign-in', 'server  never sees plaintext'],
    },
  },
  {
    slug: 'claude-ide',
    name: 'Claude IDE',
    kind: 'Desktop app',
    summary:
      'A macOS code editor built around AI coding agents, where you review every change the agent makes line by line, block by block or file by file.',
    built: [
      'Native desktop app with an embedded code editor and terminal',
      'Change review engine built on git, with diffs shown inline in the editor',
      'Runs entirely on the local machine, with no keys or data leaving it',
    ],
    stack: ['Tauri', 'Rust', 'React', 'TypeScript', 'Monaco', 'xterm.js'],
    live: '',
    code: 'https://github.com/imshn/claude-ide',
    spec: {
      label: 'claude-ide / macOS',
      lines: ['review  line · block · file · all', 'diffs  inline in the editor', 'built on  git plumbing', 'runs  100% local'],
    },
  },
];

export const clientSites = [
  {
    name: 'Top Edge MediaWorks',
    kind: 'Marketing agency website',
    summary: 'Website for a digital marketing and AI creative agency, showcasing services and client results.',
    live: 'https://www.topedgemediaworks.in',
    image: '/work/topedge.webp',
  },
  {
    name: 'Dalpat Provisions',
    kind: 'B2B supplier website',
    summary: 'Website for a bulk food supplier serving hotels, restaurants and caterers, built to bring in quote requests.',
    live: 'https://www.dalpatprovisions.com',
    image: '/work/dalpat.webp',
  },
  {
    name: 'Pan India Logistics',
    kind: 'Logistics company website',
    summary: 'Website for a freight forwarding and logistics company, covering its services, network and fleet.',
    live: 'https://www.panindia.net.in',
    image: '/work/panindia.webp',
  },
];

export const services = [
  {
    title: 'Web apps and SaaS',
    body: 'Dashboards, customer portals and full SaaS products, from the first working version to the features that come after launch.',
    points: ['Next.js, React, Node.js', 'Auth, payments, admin panels', 'PostgreSQL, MongoDB, Firebase'],
  },
  {
    title: 'AI features',
    body: 'Practical AI inside your product: generation, chat, document processing and automations that save your team real time.',
    points: ['OpenAI and Claude APIs', 'LLM workflows and agents', 'Python and FastAPI services'],
  },
  {
    title: 'Shopify stores',
    body: 'Stores that look like your brand and sell well, with custom sections and the apps you actually need.',
    points: ['Custom themes and sections', 'Store setup and migration', 'Speed and conversion fixes'],
  },
  {
    title: 'Business websites',
    body: 'Fast, search-friendly websites for companies that need to look credible and turn visitors into enquiries.',
    points: ['Design and build', 'SEO foundations', 'Content you can edit'],
  },
  {
    title: 'Mobile apps',
    body: 'Cross-platform apps for iOS and Android that share code and backend with your web product.',
    points: ['React Native', 'Shared API and auth', 'Store submission support'],
  },
];

export const process = [
  {
    title: 'Scope and fixed quote',
    body: 'We talk through what the business needs. You get a written scope, milestones and a fixed price before any work starts.',
  },
  {
    title: 'Preview from day one',
    body: 'You get a live preview link from the first day, with updates every one to two days, so there are no surprises.',
  },
  {
    title: 'Milestones you can test',
    body: 'Each milestone ends with something working that you can click through and sign off before the next one starts.',
  },
  {
    title: 'Clean handover',
    body: 'Typed, documented code in your own accounts, plus a short walkthrough video, so you are never stuck with me.',
  },
];

export const experience = [
  { place: 'Vyomr', role: 'Software Engineer' },
  { place: 'Pragiti, Inc.', role: 'Full Stack Developer' },
  { place: 'IIT Madras', role: 'BS in Data Science and Applications' },
];
