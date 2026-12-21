import { qualityFaq } from './pricing';
// All copy and links for the site live here, so updates never need a code change.
// Leave a link as an empty string until it is live; the site hides empty links.

export const profile = {
  name: 'Mohammed Shahnawaz',
  role: 'Full-stack developer',
  email: 'shahnawaz28april@gmail.com',
  whatsapp: 'https://wa.me/919602035868?text=Hi%20Shahnawaz%2C%20I%27d%20like%20to%20discuss%20a%20project.',
  upwork: 'https://www.upwork.com/freelancers/~010f79118513a7fb6d',
  // Upwork suspended the account until identity is verified (Dec 19, 2026), so its
  // profile only shows a login wall. Set back to true once the account is restored.
  upworkActive: false,
  github: 'https://github.com/imshn',
  linkedin: 'https://www.linkedin.com/in/iamshn/',
  x: 'https://x.com/anaminind',
  calendly: 'https://calendly.com/shahnawaz28april/30min',
  // Web3Forms access key: public by design, it only lets the form deliver to the inbox it was issued for.
  web3formsKey: '8ebcbaf7-57e6-4027-bde3-7a7109dca8c7',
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
  liveLabel?: string;
  extra?: { label: string; url: string };
  code: string;
  image?: string;
  imageSize?: [number, number];
  imageAlt?: string;
  spec?: { label: string; lines: string[] };
  /** Set when the work was done for an employer rather than as my own product. */
  builtFor?: string;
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
    imageSize: [1440, 813],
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
    live: 'https://pitchgenie-nu.vercel.app',
    liveLabel: 'View website',
    extra: { label: 'Open the app', url: 'https://apppitchgenie.vercel.app' },
    code: '',
    image: '/work/pitchgenie.webp',
    imageSize: [1440, 900],
    imageAlt: 'PitchGenie landing page: the AI outreach tool that actually gets replies',
  },
  {
    slug: 'dahlune',
    name: 'Dahlune',
    kind: 'Concept jewellery store',
    summary:
      'A jewellery storefront designed and built for Gulf jewellers, with bridal sets, gold priced openly by weight and karat, and a live price calculator. Dahlune is a concept brand I made to show the work, not a client.',
    built: [
      'Home, collection, 16 product pages, atelier and visit pages in plain HTML, CSS and vanilla JavaScript, with no framework',
      'Gold price calculator by karat, weight and making charge, and a price breakdown on every product',
      'Filters and sorting, a working bag and saved pieces, a private-viewing booking form and WhatsApp enquiry',
      'An English and Arabic switch with a full right-to-left layout, and prices in AED',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'GA4', 'Lottie'],
    live: 'https://imshn.vercel.app/concepts/dahlune',
    liveLabel: 'Open the store',
    code: '',
    image: '/work/dahlune.webp',
    imageSize: [1440, 899],
    imageAlt: 'Dahlune home page: a bride in gold chandelier earrings beside the headline Fine jewellery from Dubai',
  },
  {
    slug: 'clock-out',
    name: 'Clock Out!',
    kind: '3D browser game',
    builtFor: 'Umber',
    summary:
      'A 3D runner where you escape the office: run as far from your desk as you can while dodging meetings, coworkers and the Boss. Every character, obstacle and room is a live Umber asset, so setting a new default version in Umber changes the game on the next refresh, with no redeploy. It was Umber\'s demo at GITEX Dubai, 7 to 11 December 2026.',
    built: [
      'Three-lane 3D runner with lane changes, jumps and slides on the arrow keys, A and D, Space, and Down or S',
      'Character choice, three pace settings and themed levels such as a Dubai office, where kahwa and dates help and kunafa and soda slow you down',
      'Characters, obstacles and rooms loaded live from Umber, so content changes without a new deploy',
      'An Android app in React Native that wraps the game, with Firebase Analytics and Crashlytics, prepared for Play Store release',
    ],
    stack: ['JavaScript', 'three.js', 'React Native', 'Firebase', 'Umber'],
    live: 'https://the-asset-guardian-game.vercel.app/',
    liveLabel: 'Play the game',
    code: '',
    image: '/work/clock-out.webp',
    imageSize: [1439, 731],
    imageAlt: 'Clock Out! start screen with a character in a 3D office corridor, pace options and the Clock out button',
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
    live: '', // TODO: add the live demo link once the client shares it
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
    live: 'https://sable-chat.vercel.app',
    liveLabel: 'Try it live',
    code: 'https://github.com/imshn/sable',
    image: '/work/sable.webp',
    imageSize: [1440, 900],
    imageAlt: 'Sable sign-up screen: conversations that belong to no one else',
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
  {
    slug: 'minicloud',
    name: 'MiniCloud',
    kind: 'Developer platform, in progress',
    summary:
      'A self-hosted deployment platform in the spirit of Vercel: connect a GitHub repository and it builds and runs the app in Docker.',
    built: [
      'GitHub repository import, with projects grouped into workspaces',
      'Docker-based builds with build logs streamed live to the dashboard',
      'Project dashboard with deployments, settings and environment variables',
    ],
    stack: ['Next.js', 'TypeScript', 'Docker', 'Appwrite', 'GitHub API'],
    live: '',
    code: 'https://github.com/imshn/minicloud',
    spec: {
      label: 'minicloud / self-hosted deploys',
      lines: ['git push  → build', 'docker  isolated builds', 'logs  streamed live', 'deploy  your own server'],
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
    name: 'The Soirée Station',
    kind: 'Event and wedding decor website',
    summary: 'Website for an event and wedding decor studio, showcasing weddings, celebrations and commercial set-ups.',
    live: 'https://imshn.github.io/tss/',
    image: '/work/soiree.webp',
  },
  {
    name: 'Pace Branding',
    kind: 'Brand agency website',
    summary: 'Website for a brand management agency, presenting its discovery, development and refinement process to new clients.',
    live: 'https://www.pacebranding.in',
    image: '/work/pace.webp',
  },
];

export const services = [
  {
    title: 'MVP development services',
    slug: 'mvp-development',
    body: 'Dashboards, customer portals and full SaaS products, from the first working version to the features that come after launch.',
    points: ['Next.js, React, Vue.js, Angular', 'Node.js, Go, Rust back ends', 'Auth, payments, admin panels', 'PostgreSQL, MongoDB, Firebase'],
  },
  {
    title: 'AI features',
    slug: 'ai-integration',
    body: 'Practical AI inside your product: generation, chat, document processing and automations that save your team real time.',
    points: ['OpenAI and Claude APIs', 'LLM workflows and agents', 'Python and FastAPI services'],
  },
  {
    title: 'AI automation',
    slug: 'ai-automation',
    body: 'n8n workflows that connect the apps you already use and add AI steps, so repetitive work runs on its own.',
    points: ['n8n, self-hosted or Cloud', 'OpenAI and Claude steps', 'Zapier and Make migration'],
  },
  {
    title: 'Shopify stores',
    slug: 'shopify-development',
    body: 'Stores that look like your brand and sell well, with custom sections and the apps you actually need.',
    points: ['Custom themes and sections', 'Store setup and migration', 'Speed and conversion fixes'],
  },
  {
    title: 'Business websites',
    slug: 'business-websites',
    body: 'Fast, search-friendly websites for companies that need to look credible and turn visitors into enquiries.',
    points: ['Design and build', 'SEO foundations', 'Content you can edit'],
  },
  {
    title: 'Mobile apps',
    slug: 'mobile-app-development',
    body: 'Cross-platform apps for iOS and Android that share code and backend with your web product.',
    points: ['React Native and Flutter', 'Shared API and auth', 'Store submission support'],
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
  { place: 'Umber', role: 'Software Engineer' },
  { place: 'Pragiti, Inc.', role: 'Full Stack Developer' },
  { place: 'IIT Madras', role: 'BS in Data Science and Applications' },
];

export const faqs = [
  {
    q: 'What kind of projects do you take on?',
    a: 'Web apps and SaaS products, AI features inside existing products, Shopify stores, business websites and cross-platform mobile apps. I build the whole stack: front end, back end, database and deployment.',
  },
  {
    q: 'How much does a project cost?',
    a: 'Business websites start from ₹10,000 ($500 abroad), Shopify stores from ₹20,000 ($800), web apps and MVPs from ₹30,000 ($1,000), mobile apps from ₹50,000 ($1,500) and n8n automations from ₹15,000 per workflow ($500). Every project gets a fixed price, quoted after a short call about scope, so there are no surprise invoices.',
  },
  qualityFaq,
  {
    q: 'How long does a project take?',
    a: 'It depends on scope. Your quote includes a timeline broken into milestones, and you get a live preview link from the first day so you can follow progress.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. I work remotely with clients worldwide, on UTC+5:30, and keep regular updates in writing so time zones never slow a project down.',
  },
  {
    q: 'Can you take over or fix an existing codebase?',
    a: 'Yes. I can review an existing React, Next.js, Node.js or Python project, fix what is broken and keep building on it.',
  },
  {
    q: 'Who owns the code when the project is done?',
    a: 'You do. The code lives in your own GitHub and hosting accounts, and you get a short walkthrough video at handover.',
  },
  {
    q: 'How do we get started?',
    a: 'Email me, message me on WhatsApp or book a free 30-minute call with a few lines about what you want to build. I reply with questions, a plan and a fixed quote.',
  },
];
