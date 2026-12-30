// Service pages. Each one targets what buyers actually search for, and uses only true facts:
// the projects on this site, the stack, and the way the work is run.

import { qualityFaq } from './pricing';

export type ServicePage = {
  slug: string;
  /** Short name for cards, menus and breadcrumbs. */
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** One plain sentence that answers "who builds this, and how". Shown first on the page. */
  answer: string;
  intro: string[];
  included: { title: string; body: string }[];
  /** Slugs from `featured` in site.ts, or client site names. */
  proof: string[];
  proofNote: string;
  faqs: { q: string; a: string }[];
  related: string[];
  /** A fixed package: what the starting price buys. Shown as its own section under the hero. */
  package?: {
    /** Small label above the section title. Defaults to "The package". */
    eyebrow?: string;
    title: string;
    lead: string;
    items: { title: string; body: string }[];
    timeline: string;
    notIncluded: string;
  };
  /** Confirmed starting prices (17 Dec 2026). Shown under the answer and in the Service schema. */
  pricing?: {
    line: string;
    offers: { price: number; maxPrice?: number; currency: 'INR' | 'USD'; unit?: 'hour' }[];
  };
  /** A checklist section shown above the package, e.g. what a regulation asks for. */
  brief?: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { title: string; body: string }[];
    note: string;
  };
  /** Pages the facts on this page come from, listed at the bottom and in the schema citation. */
  sources?: { name: string; url: string }[];
  /** Overrides the business areaServed in this page's Service schema. */
  areaServed?: unknown[];
  /** Leave out the shared "why are your prices lower" FAQ. */
  noQualityFaq?: boolean;
};

const pages: ServicePage[] = [
  {
    slug: 'mvp-development',
    name: 'MVP and SaaS development',
    h1: 'MVP and SaaS development for founders',
    metaTitle: 'MVP and SaaS Development | Freelance Full-Stack Developer',
    metaDescription:
      'Hire a freelance full-stack developer to build your MVP or SaaS product with Next.js, Node.js and Python. Fixed price, live preview from day one.',
    answer:
      'I build MVPs and SaaS products for founders as a freelance full-stack developer: one person covering the front end, back end, database, payments and deployment, on a fixed price agreed before work starts.',
    intro: [
      'An MVP has one job: put the core of your product in front of real users quickly, without cutting corners that you will pay for later. I scope it down to the workflow that proves the idea, build it on a stack that can grow with you, and keep everything in your own accounts from the first day.',
      'I have been shipping production software since 2020. PitchGenie, on this site, is a full SaaS product I built end to end: AI generation, multi-step sequences, a shared inbox, teams, usage credits and subscription billing.',
    ],
    included: [
      { title: 'Scoping and a fixed quote', body: 'A short call, then a written scope with milestones and a fixed price. You know the total before any work starts.' },
      { title: 'Front end and product design', body: 'Next.js and React interfaces that are fast, accessible and easy to change as you learn from users.' },
      { title: 'Back end and database', body: 'Node.js or Python (FastAPI) services with PostgreSQL, MongoDB or Firebase, typed end to end.' },
      { title: 'Auth, teams and billing', body: 'Sign-in, roles, teams and subscription billing (Razorpay in PitchGenie, or the provider you prefer), so the product can charge from launch.' },
      { title: 'AI features where they help', body: 'OpenAI or Claude API features built into the workflow, not bolted on, with sensible limits and costs.' },
      { title: 'Deployment and handover', body: 'Deployed to your hosting, with documented code in your GitHub and a short walkthrough video at handover.' },
    ],
    proof: ['pitchgenie', 'crypto-tracker', 'minicloud'],
    proofNote: 'SaaS products and web apps I have built end to end.',
    faqs: [
      {
        q: 'How much does it cost to build an MVP?',
        a: 'It depends on the number of user roles, integrations and screens in the first version. MVP web apps start from ₹30,000 in India, or $1,000 for clients abroad. I quote a fixed price after a short scope call, and you see the milestones and the total before any work starts.',
      },
      {
        q: 'How long does an MVP take to build?',
        a: 'A focused MVP built around one core workflow is usually a matter of weeks, not months. Your quote includes a timeline broken into milestones, and you get a live preview link from the first day.',
      },
      {
        q: 'Which tech stack do you use for an MVP?',
        a: 'Usually Next.js and TypeScript on the front end, Node.js or Python with FastAPI on the back end, and PostgreSQL or Firebase for data. I pick what fits the product and what your future team can hire for.',
      },
      {
        q: 'Do I own the code?',
        a: 'Yes. The code lives in your own GitHub and hosting accounts from day one, and you get a walkthrough video at handover.',
      },
    ],
    related: ['nextjs-development', 'ai-integration', 'hire-developer-in-india'],
    pricing: {
      line: 'MVP web apps start from ₹30,000 in India, or $1,000 for clients abroad.',
      offers: [{ price: 30000, currency: 'INR' }, { price: 1000, currency: 'USD' }],
    },
  },
  {
    slug: 'shopify-development',
    name: 'Shopify development',
    h1: 'Shopify developer for hire: custom stores, themes and sections',
    metaTitle: 'Hire a Shopify Developer | Custom Shopify Store Development',
    metaDescription:
      'Freelance Shopify developer: a custom-coded storefront for your brand, no paid theme to buy, live in 2 to 3 weeks. From ₹20,000 in India or $800 abroad.',
    answer:
      'I am a freelance Shopify developer who codes your storefront for your brand, as a custom theme or a headless Hydrogen storefront, and sets up the whole store around it, live in 2 to 3 weeks on a fixed price.',
    intro: [
      'Most stores start from a ready-made theme, so they look like thousands of others and still need a developer to change them. I write the storefront for your products instead, in Liquid and JavaScript or in Hydrogen, and only add the apps you actually need.',
      'MAKE MINE, a vegan and cruelty-free beauty and fragrance brand, is a store I built from scratch: store setup, theme, every product, and features like a wishlist, compare, shoppable videos and a cart drawer with a free-shipping progress bar.',
    ],
    package: {
      title: 'The Shopify store package: from ₹20,000 in India, $800 abroad',
      lead: 'A custom-coded storefront is the heart of it, so there is no paid theme to buy. Paid themes on the Shopify Theme Store cost $100 to $500.',
      items: [
        { title: 'Custom storefront for your brand', body: 'A Shopify theme coded for your products, editable from the theme editor, or a headless storefront on Shopify Hydrogen. Hydrogen hosting on Shopify Oxygen costs nothing extra on paid Shopify plans.' },
        { title: 'Every page designed', body: 'Home, collection, product, cart and search pages, plus About, Contact, FAQ and your refund, shipping, privacy and terms pages.' },
        { title: 'Up to 50 products added', body: 'Products with variants, photos and descriptions from your sheet, organised into collections and menus.' },
        { title: 'Payments and shipping', body: 'Razorpay or Shopify Payments, cash on delivery if you want it, shipping rates for India and abroad, and Shiprocket if you use it. Tested with a real order.' },
        { title: 'GST and store settings', body: 'Taxes set up with the rates your accountant confirms, plus order emails, checkout and your domain connected.' },
        { title: 'SEO and analytics', body: 'Page titles, descriptions and image alt text, your sitemap in Google Search Console and Google Analytics connected.' },
        { title: 'Fast on phones', body: 'Built mobile first, with light code and optimised images, and checked on a real phone before launch.' },
        { title: 'Training and support', body: 'A one-hour training call, a recorded walkthrough video, two rounds of design changes and 30 days of free support after launch.' },
      ],
      timeline: 'Live in 2 to 3 weeks from the day you send your products, photos and logo.',
      notIncluded: 'Your running costs are your Shopify plan, your domain, and any paid apps or ads you choose. Hosting for a headless storefront is free on Shopify Oxygen. Not included: product photography, copywriting and logo design.',
    },
    included: [
      { title: 'Custom storefronts', body: 'A theme coded for your brand in Liquid and JavaScript, or a headless storefront on Shopify Hydrogen, instead of a paid template.' },
      { title: 'Custom theme sections', body: 'Sections and templates built in Liquid, so your team can edit content from the theme editor without code.' },
      { title: 'Conversion features', body: 'Mega menus, cart drawers, free-shipping progress bars, wishlists, product compare, bundles and gift hampers.' },
      { title: 'Speed and fixes', body: 'Fewer apps, lighter scripts and optimised images, so pages load quickly on mobile.' },
      { title: 'Migration', body: 'Moving an existing store or catalogue onto Shopify without losing products or structure.' },
    ],
    proof: ['makemine'],
    proofNote: 'A Shopify store I built from a blank theme to launch.',
    faqs: [
      {
        q: 'How much does a Shopify store cost?',
        a: 'Shopify stores start from ₹20,000 in India, or $800 for clients abroad. That covers a custom-coded storefront, up to 50 products, payments, shipping, SEO basics, training and 30 days of support. The final fixed price depends on scope, such as a bigger catalogue or custom features, and I quote it after a short call.',
      },
      {
        q: 'How long does it take to build a Shopify store?',
        a: 'Two to three weeks from the day you send your products, photos and logo. You get a preview link from the first day and updates every one to two days.',
      },
      {
        q: 'Do I need to buy a paid Shopify theme?',
        a: 'No. I code the storefront for your brand, so you skip the $100 to $500 that paid themes on the Shopify Theme Store cost, and you get a design nobody else has.',
      },
      {
        q: 'Do you build headless Shopify stores?',
        a: 'Yes, on Shopify Hydrogen. Hosting on Shopify Oxygen is included at no extra charge on paid Shopify plans. A custom theme suits most stores because it works with every Shopify app and the theme editor, and I will tell you on the call which fits you.',
      },
      {
        q: 'Can you build a Shopify store from scratch?',
        a: 'Yes. I built the MAKE MINE store from a blank Shopify theme to launch, including the store setup, the theme, every product page and custom features.',
      },
      {
        q: 'Do you customise existing Shopify themes?',
        a: 'Yes. I add custom sections, templates and features to an existing theme, and fix speed or layout problems, without rebuilding the whole store.',
      },
      {
        q: 'Do you build WooCommerce or WordPress stores?',
        a: 'No. I build on Shopify for stores and on Next.js for custom web apps. If you are choosing a platform, I am happy to explain the trade-offs on a call.',
      },
    ],
    related: ['business-websites', 'nextjs-development', 'hire-developer-in-india', 'white-label-web-design'],
    pricing: {
      line: 'Shopify stores from ₹20,000 in India, or $800 abroad. Custom storefront included, live in 2 to 3 weeks.',
      offers: [{ price: 20000, currency: 'INR' }, { price: 800, currency: 'USD' }],
    },
  },
  {
    slug: 'nextjs-development',
    name: 'Next.js and React development',
    h1: 'Next.js and React developer for web apps and dashboards',
    metaTitle: 'Hire a Next.js and React Developer | Freelance Web App Development',
    metaDescription:
      'Freelance Next.js and React developer with 6+ years of experience: custom web apps, dashboards, customer portals and real-time apps in TypeScript.',
    answer:
      'I offer Next.js development services as a freelance Next.js and React developer: custom web applications, dashboards, customer portals and real-time apps in TypeScript, with Node.js or Python behind them.',
    intro: [
      'Most businesses reach a point where off-the-shelf tools no longer fit, and they need a web app built around how they actually work. I build those apps with Next.js and React, and the back end, database and integrations behind them.',
      'On this site you can see Sable, an end-to-end encrypted chat app with WebRTC video calls, and a crypto portfolio tracker with lot-level tax accounting. Both are full-stack apps I built end to end.',
    ],
    included: [
      { title: 'Custom web applications', body: 'Internal tools, customer portals and dashboards built around your real workflows.' },
      { title: 'Real-time features', body: 'Chat, notifications and live updates with Socket.IO, WebRTC and Redis.' },
      { title: 'APIs and integrations', body: 'REST APIs, third-party integrations, webhooks and background jobs in Node.js or Python.' },
      { title: 'Taking over existing code', body: 'Reviewing an existing React, Next.js, Node.js or Python codebase, fixing what is broken and building on it.' },
      { title: 'Performance and SEO', body: 'Server rendering, fast page loads and the technical SEO foundations that marketing sites need.' },
    ],
    proof: ['sable', 'crypto-tracker', 'pitchgenie', 'claude-ide'],
    proofNote: 'Full-stack apps I have built with React, Next.js and TypeScript.',
    faqs: [
      {
        q: 'Why build a web app with Next.js?',
        a: 'Next.js gives you React on the front end with server rendering, routing and API routes built in, so pages load fast, rank well in search and the app is easy for other React developers to pick up.',
      },
      {
        q: 'Can you work on an existing React or Next.js codebase?',
        a: 'Yes. I can review an existing project, fix what is broken and keep building on it.',
      },
      {
        q: 'Do you build the back end too?',
        a: 'Yes. I build the whole stack: front end, back end in Node.js or Python, database, integrations and deployment.',
      },
      {
        q: 'How do you keep clients updated?',
        a: 'You get a live preview link from the first day and written updates every one to two days, with milestones you can test and sign off.',
      },
    ],
    related: ['mvp-development', 'freelance-app-developer', 'business-websites'],
  },
  {
    slug: 'ai-integration',
    name: 'AI integration',
    h1: 'AI integration: OpenAI and Claude features inside your product',
    metaTitle: 'AI Integration Developer | OpenAI and Claude API Features',
    metaDescription:
      'Add practical AI features to your product: generation, chat, document processing and automations with the OpenAI and Claude APIs.',
    answer:
      'I add practical AI features to products and internal tools, such as content generation, chat, document processing and automations, using the OpenAI and Claude APIs with Python or Node.js.',
    intro: [
      'AI is most useful when it removes a real step from someone\'s day. I start from the workflow, find where a model saves time or improves quality, and build that into your product with clear limits, error handling and costs you can predict.',
      'In PitchGenie, AI writes personalised cold emails and LinkedIn messages from lead data and analyses replies. I also studied data science at IIT Madras, which is where my interest in AI features comes from.',
    ],
    included: [
      { title: 'Generation inside your workflow', body: 'Drafts, summaries and personalised content generated from your own data, reviewed by people before it goes out.' },
      { title: 'Chat and assistants', body: 'Chat interfaces and assistants grounded in your documents or product data.' },
      { title: 'Document processing', body: 'Extracting, classifying and summarising information from documents and emails.' },
      { title: 'Automations and agents', body: 'Multi-step LLM workflows that handle repetitive tasks, with a person in the loop where it matters.' },
      { title: 'Python and FastAPI services', body: 'AI back ends as typed Python services that your product calls like any other API.' },
    ],
    proof: ['pitchgenie', 'claude-ide'],
    proofNote: 'Products I have built with AI at their core.',
    faqs: [
      {
        q: 'Which AI models do you work with?',
        a: 'Mainly the OpenAI and Anthropic Claude APIs. I choose the model for each task based on quality, speed and cost.',
      },
      {
        q: 'Can you add AI to an existing product?',
        a: 'Yes. Most AI work is adding a feature to a product that already exists, through a new API route or a Python service your app calls.',
      },
      {
        q: 'How do you keep AI costs under control?',
        a: 'By using the smallest model that does the job well, caching repeated work, setting usage limits per user, and logging every call so costs are visible.',
      },
    ],
    related: ['ai-automation', 'mvp-development', 'nextjs-development'],
  },
  {
    slug: 'ai-automation',
    name: 'AI automation and n8n workflows',
    h1: 'AI automation and n8n workflows for businesses',
    metaTitle: 'n8n Developer for AI Automation and Workflows | Freelance',
    metaDescription:
      'Freelance n8n developer for AI automation: workflows that connect your apps, add AI steps and remove manual work. Self-hosted or n8n Cloud, fixed price.',
    answer:
      'I build AI automations and n8n workflows for businesses: workflows that connect the apps you already use, add an AI step where it saves real time, and run on your own server or n8n Cloud.',
    intro: [
      'Most teams lose hours a week copying data between tools, answering the same questions and chasing follow-ups. An automation takes those steps off people: a new lead lands in your CRM with a summary, an invoice is read and filed, a customer gets an answer on WhatsApp or email, and a person steps in only where judgement is needed.',
      'I use n8n because it can run on your own server, charges by workflow run rather than by each step, and lets me drop into JavaScript or Python when a ready-made node is not enough. Where n8n is the wrong fit, I build the automation as a small service instead. The AI side comes from the same work as PitchGenie, which writes personalised outreach from lead data and analyses replies.',
    ],
    included: [
      { title: 'Workflow mapping and a fixed quote', body: 'A short call to map the steps you repeat today, then a written list of workflows and a fixed price.' },
      { title: 'n8n workflows', body: 'Workflows that connect your CRM, email, forms, sheets, payments and chat tools, with error alerts so failures never go unnoticed.' },
      { title: 'AI steps and agents', body: 'OpenAI or Claude steps that summarise, classify, draft replies or extract data, with a person approving anything that goes out.' },
      { title: 'Hosting and setup', body: 'n8n self-hosted on your own server or set up on n8n Cloud, always in your account, with backups and access you control.' },
      { title: 'Zapier and Make migration', body: 'Existing Zapier or Make automations rebuilt in n8n when the per-task bills have grown too large.' },
      { title: 'Handover and support', body: 'A short walkthrough of each workflow and notes on how to change it, plus fixes when an app you use changes its API.' },
    ],
    proof: ['pitchgenie', 'claude-ide'],
    proofNote: 'Products I have built with AI and automation at their core.',
    faqs: [
      {
        q: 'Why n8n instead of Zapier or Make?',
        a: 'n8n can run on your own server, charges by workflow run rather than by each step, and allows custom code inside a workflow. Zapier and Make are quicker for very simple flows, so I suggest them when they fit better.',
      },
      {
        q: 'What can you automate?',
        a: 'Lead capture into your CRM, follow-up emails, WhatsApp and email replies, invoice and document processing, reports from your sheets or database, and syncing data between the tools you use.',
      },
      {
        q: 'Where does n8n run, and who owns it?',
        a: 'On your own server or your n8n Cloud account. The workflows, credentials and data stay in your accounts, not mine.',
      },
      {
        q: 'Do you work as an n8n consultant?',
        a: 'Yes. Besides building new workflows, I review existing n8n setups, plan which steps are worth automating, and fix workflows that fail or cost too much to run. I work remotely with businesses in India, the US, the UK and the Gulf.',
      },
      {
        q: 'Can you automate WhatsApp?',
        a: 'Yes. n8n has a WhatsApp Business Cloud node for the official WhatsApp Business Platform, so a workflow can send order updates, reminders and replies, and hand the chat to a person when needed. Meta charges its own fees for business messages, separate from my price.',
      },
      {
        q: 'Will AI send messages to my customers on its own?',
        a: 'Only if you want it to. By default an AI step drafts or sorts, and a person on your team approves anything that goes out.',
      },
      {
        q: 'How much does an automation cost?',
        a: 'Each workflow starts from ₹15,000 to ₹20,000 in India, or $500 for clients abroad, depending on how many apps and steps it connects. I map the steps with you first and quote a fixed price per workflow.',
      },
    ],
    related: ['ai-integration', 'mvp-development', 'hire-developer-in-india'],
    pricing: {
      line: 'Workflows start from ₹15,000 to ₹20,000 each in India, or $500 each for clients abroad.',
      offers: [{ price: 15000, currency: 'INR' }, { price: 500, currency: 'USD' }],
    },
  },
  {
    slug: 'business-websites',
    name: 'Business websites',
    h1: 'Freelance website developer for businesses that want enquiries',
    metaTitle: 'Freelance Website Developer for Businesses | SEO-Ready Sites',
    metaDescription:
      'Fast, SEO-ready business websites that bring in enquiries, for companies in Mumbai, Bengaluru, Delhi NCR, Pune, Hyderabad and abroad.',
    answer:
      'I am a freelance website developer who builds fast, search-friendly business websites that turn visitors into enquiries, working remotely with companies across India and abroad, on a fixed price.',
    intro: [
      'A business website has to do three things: look credible, load quickly on a phone, and make it easy to get in touch. I design and build sites around those goals, with the technical SEO and structured data that help them show up in Google and in AI answers.',
      'Top Edge MediaWorks, Dalpat Provisions, The Soirée Station and Pace Branding are websites I have built for real businesses: a marketing agency, a bulk food supplier, an event decor studio and a brand agency.',
    ],
    included: [
      { title: 'Design and build', body: 'A site designed around your services and your customers, not a generic template.' },
      { title: 'SEO foundations', body: 'Clean URLs, titles, meta descriptions, sitemaps, structured data and fast pages from the start.' },
      { title: 'Lead capture', body: 'Contact forms that actually deliver, WhatsApp and call buttons, and booking links.' },
      { title: 'Content you can edit', body: 'Copy and images kept in one place, so updates do not need a developer.' },
      { title: 'Hosting and handover', body: 'Deployed on fast hosting in your own account, with your domain and email set up.' },
    ],
    proof: ['Top Edge MediaWorks', 'Dalpat Provisions', 'The Soirée Station', 'Pace Branding'],
    proofNote: 'Websites I have built for businesses.',
    faqs: [
      {
        q: 'Which kinds of businesses do you build websites for?',
        a: 'Mostly local and service businesses that need enquiries: dentists and clinics, pharmacies and medical stores, salons, restaurants and cafes, jewellers, photographers and studios, agencies and B2B suppliers. Each site is built around how that business gets customers, such as bookings, menus, WhatsApp enquiries or a portfolio.',
      },
      {
        q: 'Do you build websites for businesses in my city?',
        a: 'Yes. I work remotely with businesses across India, including Mumbai, Bengaluru, Delhi NCR, Pune and Hyderabad, and with clients in the US, UK and Gulf. Everything runs over calls, a live preview link and written updates.',
      },
      {
        q: 'How much does a business website cost?',
        a: 'Business websites of 5 to 10 pages start from ₹10,000 in India, or $500 for clients abroad. The final price depends on the number of pages, the design work and features like forms, booking or a blog, and I quote it as a fixed price after a short call.',
      },
      {
        q: 'Will my website be ready for Google?',
        a: 'Yes. Every site gets clean URLs, page titles and descriptions, a sitemap, structured data and fast loading, and I can help you set up Google Search Console.',
      },
      {
        q: 'Can I update the website myself?',
        a: 'Yes. Content is kept in one place so text and images can be changed without touching the layout.',
      },
    ],
    related: ['shopify-development', 'nextjs-development', 'mvp-development', 'white-label-web-design', 'pharmacy-website-uttar-pradesh'],
    pricing: {
      line: 'Business websites of 5 to 10 pages start from ₹10,000 in India, or $500 for clients abroad.',
      offers: [{ price: 10000, currency: 'INR' }, { price: 500, currency: 'USD' }],
    },
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile apps',
    h1: 'React Native app development for iOS and Android',
    metaTitle: 'Hire a React Native Developer | iOS and Android Apps',
    metaDescription:
      'Cross-platform iOS and Android apps in React Native that share code, API and sign-in with your web product. Freelance full-stack developer, fixed-price quotes.',
    answer:
      'I build cross-platform iOS and Android apps in React Native that share their API, sign-in and business logic with your web product, so one codebase serves both.',
    intro: [
      'If you already have a web product, or are building one, a React Native app lets you reach iOS and Android without maintaining two separate native codebases. Because I build the back end too, the app and the web product use the same API and accounts.',
      'React Native uses React and TypeScript, the same tools I use for web apps, so features can move between web and mobile without being rewritten from scratch.',
    ],
    included: [
      { title: 'One app for iOS and Android', body: 'A single React Native codebase in TypeScript for both platforms.' },
      { title: 'Shared API and auth', body: 'The app signs in to the same accounts and talks to the same API as your web product.' },
      { title: 'Push notifications and offline basics', body: 'Notifications, local storage and the device features your app needs.' },
      { title: 'Store submission support', body: 'Help preparing builds, listings and submissions for the App Store and Google Play.' },
    ],
    proof: ['sable', 'pitchgenie'],
    proofNote: 'Products whose back ends and real-time features carry over to mobile.',
    faqs: [
      {
        q: 'Should I build my app in React Native or Flutter?',
        a: 'Both build iOS and Android apps from one codebase. React Native uses React and TypeScript, so it fits best when you also have a React or Next.js web product and want to share code and developers across both.',
      },
      {
        q: 'Can the app share a back end with my website?',
        a: 'Yes. I build the API once and both the website and the app use it, with the same user accounts.',
      },
      {
        q: 'Do you help publish to the App Store and Google Play?',
        a: 'Yes. I help prepare the builds, store listings and submissions.',
      },
    ],
    related: ['freelance-app-developer', 'mvp-development', 'hire-developer-in-india'],
    pricing: {
      line: 'Mobile apps start from ₹50,000 in India, or $1,500 for clients abroad.',
      offers: [{ price: 50000, currency: 'INR' }, { price: 1500, currency: 'USD' }],
    },
  },
  {
    slug: 'freelance-app-developer',
    name: 'Freelance app developer',
    h1: 'Freelance app developer for web and mobile apps',
    metaTitle: 'Freelance App Developer in India | Web and Mobile Apps',
    metaDescription:
      'Hire a freelance app developer with 6+ years of experience: web apps in Next.js and React, mobile apps in React Native, one shared back end. Fixed-price quotes.',
    answer:
      'I am Mohammed Shahnawaz, a freelance app developer in India who builds web apps in Next.js and React and mobile apps in React Native, with the back end, database and deployment behind them, on a fixed price.',
    intro: [
      'Most products people call an app need more than screens: sign-in, a database, payments, notifications and somewhere to run. As a full-stack freelancer I build all of it, so you are not stitching together a designer, a front-end developer and a back-end developer.',
      'PitchGenie, Sable and the crypto portfolio tracker on this site are apps I built end to end, from the database to the interface: an AI SaaS product, an end-to-end encrypted chat app with video calls, and a tax-lot accounting tool.',
    ],
    included: [
      { title: 'Web apps', body: 'Customer portals, dashboards and SaaS products in Next.js, React and TypeScript.' },
      { title: 'Mobile apps', body: 'iOS and Android apps from one React Native codebase that shares the API with your web app.' },
      { title: 'Back end and database', body: 'Node.js or Python APIs with PostgreSQL, MongoDB or Firebase, typed end to end.' },
      { title: 'Sign-in, payments and notifications', body: 'Accounts, roles, subscription billing and push or email notifications.' },
      { title: 'AI features', body: 'OpenAI or Claude API features where they save your users real time.' },
      { title: 'Launch and handover', body: 'Deployed in your own accounts, with documented code and a walkthrough video.' },
    ],
    proof: ['pitchgenie', 'sable', 'crypto-tracker'],
    proofNote: 'Apps I have built end to end.',
    faqs: [
      {
        q: 'Should I hire a freelance app developer or an agency?',
        a: 'A freelancer usually costs less and you talk directly to the person writing the code. An agency makes sense when you need several specialists working at the same time, such as separate design, iOS and Android teams.',
      },
      {
        q: 'Do you build both the web app and the mobile app?',
        a: 'Yes. I build the web app in Next.js and the mobile app in React Native, on one shared API, so both use the same accounts and data.',
      },
      {
        q: 'How is an app project priced?',
        a: 'Web apps start from ₹30,000 or $1,000, and mobile apps from ₹50,000 or $1,500. Every project gets a fixed price, quoted after a short call about scope, and you see the milestones and the total before any work starts.',
      },
      {
        q: 'Can you work with clients outside India?',
        a: 'Yes. I work remotely with clients in India, the US, the UK, the Gulf and elsewhere, with written updates every one to two days.',
      },
    ],
    related: ['mobile-app-development', 'mvp-development', 'nextjs-development'],
    pricing: {
      line: 'Web apps start from ₹30,000 or $1,000, and mobile apps from ₹50,000 or $1,500.',
      offers: [{ price: 30000, currency: 'INR' }, { price: 1000, currency: 'USD' }, { price: 50000, currency: 'INR' }, { price: 1500, currency: 'USD' }],
    },
  },
  {
    slug: 'hire-developer-in-india',
    name: 'Hire a developer in India',
    h1: 'Hire Indian developers: work directly with a full-stack developer in India',
    metaTitle: 'Hire Indian Developers | Freelance Full-Stack Developer in India',
    metaDescription:
      'Hire a freelance full-stack developer in India for Next.js, SaaS, Shopify and AI work. Direct contact, fixed prices, code in your own accounts.',
    answer:
      'You can hire me, Mohammed Shahnawaz, as a freelance full-stack developer based in India: you work with me directly, on a fixed price, with written updates every one to two days and the code in your own accounts.',
    intro: [
      'Founders and businesses in the US, UK, Gulf and elsewhere hire developers in India to get senior work at a fair price. The risk is usually not skill but communication and ownership. I solve that with a written scope, a fixed quote, a live preview link from the first day and code that lives in your accounts, not mine.',
      'I have 6+ years of experience shipping production software, a BS in Data Science and Applications from IIT Madras, and I work as a software engineer at Umber. You can hire me directly or through Upwork.',
    ],
    included: [
      { title: 'Direct contact', body: 'You talk to the person who writes the code. No account managers, no hand-offs.' },
      { title: 'Time zone overlap', body: 'India is UTC+5:30: Gulf working days overlap almost fully, the UK overlaps in its morning, and US clients get written updates waiting each morning plus calls booked at a time that suits both sides.' },
      { title: 'Fixed-price milestones', body: 'A written scope, milestones and a fixed price before work starts, so there are no surprise invoices.' },
      { title: 'Ownership from day one', body: 'Code in your GitHub, hosting in your account and a walkthrough video at handover.' },
      { title: 'Flexible contracts', body: 'Work directly, or through Upwork if you prefer its contracts and payment protection.' },
      { title: 'Offshore without the agency layer', body: 'An offshore developer usually means an outsourcing firm in between. Here you hire one engineer directly, so nothing is lost in hand-offs and you pay for the work, not the overhead.' },
      { title: 'For agencies: white-label work', body: 'Agencies in the US, UK and Gulf can hand me websites, Shopify stores and web apps to build under their own brand, with an NDA and fixed prices. See the white label page for how it works.' },
    ],
    proof: ['pitchgenie', 'makemine', 'sable'],
    proofNote: 'Work I have shipped for clients and as my own products.',
    faqs: [
      {
        q: 'Why hire a developer in India?',
        a: 'You get experienced engineers at a lower cost than in the US, UK or Gulf. Working directly with an independent developer also means you talk to the person writing the code.',
      },
      {
        q: 'How do you handle the time difference?',
        a: 'I write an update every one to two days and share a live preview link, so you can check progress whenever your day starts. Calls are booked through Calendly at a time that works for both of us.',
      },
      {
        q: 'How do contracts and payments work?',
        a: 'You can hire me directly with a written scope and fixed price, or through Upwork if you prefer its contracts and payment protection.',
      },
      {
        q: 'Who owns the code?',
        a: 'You do. It lives in your own GitHub and hosting accounts from the first day.',
      },
    ],
    related: ['mvp-development', 'shopify-development', 'nextjs-development', 'white-label-web-design'],
    pricing: {
      line: 'Hourly work is $25 to $30 an hour, and fixed-price MVP web apps start from $1,000.',
      offers: [{ price: 25, maxPrice: 30, currency: 'USD', unit: 'hour' }, { price: 1000, currency: 'USD' }],
    },
  },
  {
    slug: 'white-label-web-design',
    name: 'White label web design for agencies',
    h1: 'White label web design and development for agencies',
    metaTitle: 'White Label Web Design and Development for Agencies',
    metaDescription:
      'White label websites, Shopify stores and web apps for agencies, built under your brand by a freelance developer. NDA, fixed prices, about two weeks.',
    answer:
      'I am Mohammed Shahnawaz, a freelance full-stack developer in India who builds websites, Shopify stores and web apps for agencies under the agency\'s own brand: your client sees only your name, and you keep the client relationship.',
    intro: [
      'White label web design means your agency sells the website and an outside developer builds it quietly behind you. You handle the client, the brief and the invoice. I turn your designs or brand guide into a fast, finished site, hand it back with no trace of me in it, and you present it as your own work.',
      'You work directly with the developer who writes the code, not an account manager. A 5 to 10 page website usually takes about two weeks and a Shopify store two to three weeks, every project gets a fixed price before work starts, and my starting prices are published below, so you can price your own offer before we even talk.',
    ],
    package: {
      eyebrow: 'White label terms',
      title: 'Your brand on the work. Me behind it.',
      lead: 'These are the terms every agency project runs on. If your agency has its own contract or NDA, I am happy to work under it.',
      items: [
        { title: 'Your brand only', body: 'No credit, footer link or mention of me on the site, in the code, in emails or in anything your client sees.' },
        { title: 'You keep the client', body: 'I talk to you, not your client. If you want me on a client call, I join as part of your team.' },
        { title: 'NDA before we start', body: 'I sign your NDA, or use mine, before you share the brief, the client name or any files.' },
        { title: 'Handover in your accounts', body: 'Code goes to your GitHub or your client\'s, hosting and domains stay in their accounts, and handover notes are written without my name.' },
        { title: 'Not in my portfolio', body: 'White label work never appears on this site or my profiles unless you say in writing that it can.' },
        { title: 'Fixed price per project', body: 'A written scope and a fixed price before work starts. No retainer and no minimum number of projects.' },
        { title: 'Your tools, your process', body: 'Updates in Slack, WhatsApp, email or your project tool, every one to two days, with a live preview link for your reviews.' },
        { title: 'Small jobs welcome', body: 'Overflow when your team is full, a page or two, a fix on a half-finished build, or a full site from scratch.' },
      ],
      timeline: 'Websites of 5 to 10 pages usually take about two weeks; Shopify stores take two to three weeks.',
      notIncluded: 'Not included: logo and brand identity design, illustrations, copywriting, and ongoing SEO or ads management. I do not take WordPress, Webflow, Wix or PHP projects.',
    },
    included: [
      { title: 'Websites from your designs', body: 'Your Figma or PDF designs turned into a fast, responsive Next.js or React site that matches them closely on every screen size.' },
      { title: 'Page layouts from your brand guide', body: 'No Figma file yet? I lay out the pages from your brand guide and reference sites, for you and your client to approve before I build.' },
      { title: 'Shopify stores', body: 'A custom-coded storefront for your client\'s products, as a Shopify theme or a headless Hydrogen store, so nobody buys a paid theme.' },
      { title: 'Web apps and portals', body: 'Customer portals, dashboards, booking systems and MVPs in Next.js, with the back end, database and sign-in behind them.' },
      { title: 'SEO foundations built in', body: 'Clean URLs, titles, meta descriptions, structured data, a sitemap and fast pages, so the site is ready for your SEO team.' },
      { title: 'Fixes and takeovers', body: 'Taking over a React, Next.js or Shopify build another developer left half-done, fixing what is broken and finishing it.' },
    ],
    proof: ['makemine', 'dahlune', 'Top Edge MediaWorks', 'Pace Branding', 'Dalpat Provisions', 'The Soirée Station'],
    proofNote: 'Websites and stores I have built. White label work stays private, so these are my own and direct projects.',
    faqs: [
      {
        q: 'What is white label web design?',
        a: 'White label web design is when an agency sells a website under its own brand and an outside developer or studio builds it. The client only ever deals with the agency. With me, you send the brief and designs, I build the site, and you deliver it to your client as your agency\'s work.',
      },
      {
        q: 'How much does white label web design cost?',
        a: 'My starting prices are the same for agencies as for direct clients: websites from $500, Shopify stores from $800, web apps from $1,000 and mobile apps from $1,500, or $25 to $30 an hour. For agencies in India they start from ₹10,000, ₹20,000, ₹30,000 and ₹50,000. You set what your client pays. I quote a fixed price for each project after seeing the brief.',
      },
      {
        q: 'How long does a white label website take?',
        a: 'A 5 to 10 page website usually takes about two weeks from the day I have the designs and content. A Shopify store takes two to three weeks. Web apps get a timeline broken into milestones in the quote.',
      },
      {
        q: 'Will my client know you built the website?',
        a: 'No. My name is not on the site, in the code or in the handover notes, I do not contact your client, and I do not show the work in my portfolio unless you agree to it in writing.',
      },
      {
        q: 'Do you sign an NDA?',
        a: 'Yes. I sign your agency\'s NDA, or send you mine, before you share the client name, the brief or any files.',
      },
      {
        q: 'Which platforms do you build on?',
        a: 'Next.js and React for websites and web apps, Shopify for online stores (a custom theme or headless Hydrogen), and React Native for mobile apps. I do not take WordPress, Webflow, Wix or PHP projects.',
      },
      {
        q: 'How do we work together across time zones?',
        a: 'I am in India (UTC+5:30). Gulf working days overlap almost fully and the UK overlaps in its morning. US agencies get a written update waiting each morning and a live preview link they can review any time, plus calls at a time that suits both sides.',
      },
      {
        q: 'Is there a minimum commitment or retainer?',
        a: 'No. You can start with one website, a single page or a fix on an existing build, and send more work when it suits you.',
      },
    ],
    related: ['business-websites', 'shopify-development', 'hire-developer-in-india'],
    pricing: {
      line: 'Agency projects start from $500 for a website, $800 for a Shopify store and $1,000 for a web app (₹10,000, ₹20,000 and ₹30,000 in India).',
      offers: [
        { price: 500, currency: 'USD' },
        { price: 800, currency: 'USD' },
        { price: 1000, currency: 'USD' },
        { price: 10000, currency: 'INR' },
        { price: 20000, currency: 'INR' },
        { price: 30000, currency: 'INR' },
      ],
    },
  },
  {
    slug: 'pharmacy-website-uttar-pradesh',
    name: 'Pharmacy websites for UP (FSDA order)',
    h1: 'Pharmacy website for UP medical stores, ready for the FSDA order',
    metaTitle: 'Pharmacy Website for UP Medical Stores | FSDA Order Ready',
    metaDescription:
      'A pharmacy website for UP medical stores and hospital pharmacies that meets the FSDA order: licence, pharmacist, weekly stock, prices and a counter QR code.',
    answer:
      'I build pharmacy websites for medical stores and hospital pharmacies in Uttar Pradesh that show everything the FSDA order asks for: your licence, your pharmacist, a weekly stock list and prices, with a QR code poster for your billing counter, on a fixed price.',
    intro: [
      'In October 2026 the Food Safety and Drug Administration of Uttar Pradesh (FSDA) ordered every retail pharmacy in the state, hospital pharmacies included, to run a public website from 1 November 2026. Drug inspectors are checking, and in November the FSDA suspended the licences of nine hospital pharmacies in Lucknow for not following the order.',
      'Most ready-made tools put your store on their own subdomain for a yearly subscription. I build a proper website on your own domain, with a stock list you update from a Google Sheet or your billing software\'s Excel export in a few minutes a week, plus the search and Google Maps groundwork that helps nearby customers find your store.',
    ],
    brief: {
      eyebrow: 'The FSDA checklist',
      title: 'What the order asks a pharmacy website to show.',
      lead: 'These are the items reported from the FSDA order of 1 October 2026, signed by FSDA Commissioner Dr Roshan Jacob. Every site I build covers all of them.',
      items: [
        { title: 'Pharmacy name and drug licence number', body: 'The store name exactly as it appears on the licence, with the licence number.' },
        { title: 'Licence holder and premises', body: 'The licence holder\'s name and the address of the licensed premises.' },
        { title: 'Your pharmacist', body: 'The appointed pharmacist\'s name, registration number and photograph.' },
        { title: 'Medicine stock, updated weekly', body: 'A public list of the medicines you stock, refreshed every week, with the date it was last updated.' },
        { title: 'Prices', body: 'A price list. Hospital and in-patient pharmacies must also show each medicine\'s manufacturer, brand and generic name, its price to retailer (PTR) and its price to consumer (PTC).' },
        { title: 'Website address and QR code at the counter', body: 'The website address and a QR code displayed prominently at your billing counter, so customers can open the site from their phone.' },
      ],
      note: 'This checklist is based on news reports of the order, because the full text is not published online, and the reference numbers quoted on different sites do not match. Confirm the details with your drug inspector or the FSDA office. This page is not legal advice.',
    },
    package: {
      eyebrow: 'The package',
      title: 'An FSDA-ready pharmacy website: from ₹10,000, and the site is yours',
      lead: 'One fixed price for the build, no yearly subscription to me, and the domain and hosting stay in your name.',
      items: [
        { title: 'Licence and premises page', body: 'Store name, drug licence number, licence holder, full address, phone, opening hours and a Google Maps link.' },
        { title: 'Pharmacist page', body: 'Your pharmacist\'s name, registration number and photograph, easy to change if the pharmacist changes.' },
        { title: 'Weekly stock list', body: 'Searchable on a phone, with a "last updated" date. You update it from a Google Sheet or the Excel or CSV export of your billing software, such as Marg or Busy.' },
        { title: 'Price list, PTR and PTC', body: 'MRP for retail stores. For hospital pharmacies, the manufacturer, brand, generic name, PTR and PTC table the order asks for.' },
        { title: 'Counter QR poster', body: 'A print-ready QR poster in A4 and A5 that opens your website, plus the address printed on it for anyone who types it.' },
        { title: 'Hindi and English', body: 'Pages in both languages, so every customer can read the details.' },
        { title: 'Found on Google', body: 'Page titles, structured data, a sitemap and Google Search Console set up, and your Google Business Profile linked, so people searching for a medical store nearby can find you.' },
        { title: 'WhatsApp enquiries', body: 'A button that lets customers ask on WhatsApp whether a medicine is in stock before they visit.' },
      ],
      timeline: 'Live in 3 to 5 working days from the day you send your licence, pharmacist details and stock file.',
      notIncluded: 'Your running costs are your domain and hosting, both in your name, and the quote tells you the yearly figure. Not included: online medicine sales or home delivery, which have legal rules of their own, and billing software.',
    },
    included: [
      { title: 'Retail medical stores', body: 'The full FSDA checklist for a single store: licence, pharmacist, weekly stock, prices and the counter QR code.' },
      { title: 'Hospital and in-patient pharmacies', body: 'Everything for a retail store, plus the PTR and PTC price table with manufacturer, brand and generic names.' },
      { title: 'Chains and multiple branches', body: 'One site with a page for each branch and its own licence, pharmacist and stock list, or a separate site per store.' },
      { title: 'Fixing an existing site', body: 'Already have a website? I check it against the checklist and add the missing pages, the stock list and the QR poster.' },
      { title: 'Stock updates that take minutes', body: 'Paste this week\'s stock into a Google Sheet or upload your billing software\'s export, and the site shows it with the new date.' },
      { title: 'Done-for-you weekly updates', body: 'Rather not do it yourself? Send me the stock file each week and I update the site for a small monthly fee, quoted with the build.' },
    ],
    proof: ['Dalpat Provisions', 'Top Edge MediaWorks', 'The Soirée Station', 'Pace Branding'],
    proofNote: 'Websites I have built for Indian businesses.',
    faqs: [
      {
        q: 'Is a website mandatory for medical stores in UP?',
        a: 'Yes, according to news reports of the FSDA order dated 1 October 2026. It asks every retail pharmacy in Uttar Pradesh, including hospital pharmacies, to run a public website from 1 November 2026, and drug inspectors check it. I have not seen the full text of the order, so confirm the details with your drug inspector or the FSDA office.',
      },
      {
        q: 'What must a pharmacy website show under the FSDA order?',
        a: 'The pharmacy name and drug licence number, the licence holder\'s name and address, the appointed pharmacist\'s name, registration number and photograph, medicine stock updated every week, and prices. Hospital and in-patient pharmacies must also show each medicine\'s manufacturer, brand and generic name, PTR and PTC. The website address and a QR code must be displayed at the billing counter.',
      },
      {
        q: 'How much does a pharmacy website cost?',
        a: 'My FSDA-ready pharmacy websites start from ₹10,000 as a one-time fixed price, for a site on your own domain that you own. Your running costs are the domain and hosting in your name. A hospital pharmacy with a PTR and PTC table, or a chain with several branches, gets its own fixed quote after a short call.',
      },
      {
        q: 'How do I update the stock list every week?',
        a: 'Paste your current stock into a Google Sheet, or upload the Excel or CSV export from your billing software, such as Marg or Busy, and the website shows the new list with that day\'s date. It takes a few minutes. If you prefer, I can do the weekly update for you for a small monthly fee.',
      },
      {
        q: 'What do hospital pharmacies have to show?',
        a: 'Everything a retail store shows, plus a price table with each medicine\'s manufacturer, brand name, generic name, PTR (price to retailer) and PTC (price to consumer). Medical Dialogues reported on 13 December 2026 that 149 hospitals and pharmacies had adopted the price disclosure by 2 December, with 31 December 2026 set for the rest.',
      },
      {
        q: 'What happens if a pharmacy does not follow the order?',
        a: 'FSDA drug inspectors have been checking pharmacies across the state. UNI reported on 27 November 2026 that the FSDA started action against 13 hospital pharmacies in Lucknow and suspended the licences of nine of them for not following the order. Ask your drug inspector what applies to your store.',
      },
      {
        q: 'How long does it take to get my pharmacy website live?',
        a: 'Three to five working days from the day you send your licence details, your pharmacist\'s details and photo, and your stock file. You get a preview link to check before it goes live, and the QR poster to print.',
      },
      {
        q: 'Does this rule apply outside Uttar Pradesh?',
        a: 'The website order is from the FSDA of Uttar Pradesh, so it covers pharmacies in UP. As of 30 December 2026 I have not found a similar website rule in other states. Pharmacies anywhere in India can still use a site like this to show their stock and get WhatsApp enquiries.',
      },
    ],
    related: ['business-websites', 'nextjs-development', 'ai-automation'],
    pricing: {
      line: 'FSDA-ready pharmacy websites start from ₹10,000, one-time, on your own domain.',
      offers: [{ price: 10000, currency: 'INR' }],
    },
    sources: [
      { name: 'GKToday: Uttar Pradesh orders online disclosure by pharmacies', url: 'https://www.gktoday.in/uttar-pradesh-orders-online-disclosure-by-pharmacies/' },
      { name: 'TeamLease RegTech: FSDAUP directs every retail pharmacy to run a public website', url: 'https://teamleaseregtech.com/updates/article/60280/fsdaup-directs-every-retail-pharmacy-to-run-a-public-website' },
      { name: 'UNI: report on the FSDA website order (6 October 2026)', url: 'https://www.uniindia.com/north-india/admin-up-drug-prices-websites/204706' },
      { name: 'UNI: Licences of nine hospital pharmacies suspended in Lucknow (27 November 2026)', url: 'https://www.uniindia.com/north-india/admin-lucknow-pharma-licences-suspended/259177' },
      { name: 'Medical Dialogues: UP directs hospital pharmacies to display medicine prices (13 December 2026)', url: 'https://medicaldialogues.in/news/industry/pharma/up-directs-hospital-pharmacies-to-display-medicine-purchase-selling-prices-launches-statewide-drive-185260' },
    ],
    areaServed: [{ '@type': 'State', name: 'Uttar Pradesh', containedInPlace: { '@type': 'Country', name: 'India' } }],
    noQualityFaq: true,
  },
];

/** Every priced service page also answers the lower-price question. */
export const servicePages: ServicePage[] = pages.map((p) => (p.pricing && !p.noQualityFaq ? { ...p, faqs: [...p.faqs, qualityFaq] } : p));

export const getService = (slug: string) => servicePages.find((s) => s.slug === slug);
