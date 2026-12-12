// Blog posts. Each one answers a question buyers search for, opens with a direct answer,
// and links to the service it relates to. Only general, checkable facts and first-hand experience.

export type Block = { h2: string; paras?: string[]; list?: string[]; after?: string[] };

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  published: string;
  updated: string;
  /** The answer in one or two sentences, shown first. */
  answer: string;
  blocks: Block[];
  faqs: { q: string; a: string }[];
  service: string;
};

export const posts: Post[] = [
  {
    slug: 'how-much-does-an-mvp-cost',
    title: 'How much does it cost to build an MVP? What actually drives the price',
    metaTitle: 'How Much Does It Cost to Build an MVP? What Drives the Price',
    description:
      'What decides the cost of an MVP: user roles, integrations, payments, AI and design. How fixed-price quotes work, and how to keep the first version lean.',
    published: '2026-12-12',
    updated: '2026-12-12',
    answer:
      'The cost of an MVP depends mostly on how many user roles, screens and integrations the first version needs, not on the idea itself. The cheapest way to build one is to cut the scope to the single workflow that proves the product, then get a fixed price for exactly that.',
    blocks: [
      {
        h2: 'The five things that decide the price',
        paras: ['When I scope an MVP, almost all of the cost comes from five places:'],
        list: [
          'User roles: an app with one type of user is far simpler than one with customers, staff and admins, each with their own screens and permissions.',
          'Integrations: every outside system, such as payments, email, a CRM or a data provider, adds set-up, error handling and testing.',
          'Payments and billing: one-off payments are simple; subscriptions, usage credits, teams and invoices add real work.',
          'AI features: calling a model is quick, but making the output reliable, affordable and safe to show users takes time.',
          'Design: a clean interface built from a component library costs less than a fully custom design system.',
        ],
      },
      {
        h2: 'What a fixed-price quote should include',
        paras: [
          'A fixed price only protects you if the scope behind it is written down. Before any work starts, a good quote should give you:',
        ],
        list: [
          'a written list of the screens and features in the first version',
          'milestones, each ending with something you can click through and sign off',
          'what is not included, so there are no arguments later',
          'who owns the code and where it will live',
        ],
        after: [
          'This is how I quote every project: a short call, then a written scope, milestones and one fixed total.',
        ],
      },
      {
        h2: 'How to keep the first version lean',
        list: [
          'Build one workflow end to end before adding a second.',
          'Use proven services for sign-in, payments and email instead of building them yourself.',
          'Start with one user role if you can, and add admin tools only when you need them.',
          'Leave settings pages, dark mode and nice-to-have features for after launch.',
          'Choose a mainstream stack, such as Next.js, TypeScript and PostgreSQL, so the next developer can pick it up.',
        ],
      },
      {
        h2: 'A real example: PitchGenie',
        paras: [
          'PitchGenie is an AI outreach SaaS I built: lead upload and enrichment, AI-written emails, multi-step sequences, a shared inbox, teams, usage credits and Razorpay billing. That is a full product, not an MVP. Its MVP would have been one thing: upload leads, generate an email, send it. Everything else came after users showed it was worth building.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is it cheaper to hire a freelancer or an agency for an MVP?',
        a: 'A freelancer usually costs less because there are no account managers or overheads, and you talk directly to the person writing the code. An agency makes more sense when you need several specialists working in parallel.',
      },
      {
        q: 'Can an MVP be built on a fixed price?',
        a: 'Yes, as long as the scope is written down first. Fixed-price milestones protect you from open-ended hourly bills.',
      },
    ],
    service: 'mvp-development',
  },
  {
    slug: 'how-long-does-it-take-to-build-an-mvp',
    title: 'How long does it take to build an MVP?',
    metaTitle: 'How Long Does It Take to Build an MVP? A Developer\'s Answer',
    description:
      'How long an MVP takes, what slows it down, and how to get a working version in front of users in weeks rather than months.',
    published: '2026-12-12',
    updated: '2026-12-12',
    answer:
      'A focused MVP built around one core workflow is usually a matter of weeks, not months. What stretches the timeline is rarely the code: it is unclear scope, slow feedback and features added halfway through.',
    blocks: [
      {
        h2: 'What a typical MVP build looks like',
        list: [
          'Scope: agree the one workflow the first version must prove, and write it down.',
          'Foundations: sign-in, database, deployment and a live preview link, ideally in the first days.',
          'Core workflow: the screens and logic that deliver the main value, built milestone by milestone.',
          'Polish and launch: fixing what testers find, then putting it in front of real users.',
        ],
        after: [
          'I share a live preview link from the first day and write an update every one to two days, so you can see the product grow instead of waiting for a big reveal.',
        ],
      },
      {
        h2: 'What makes an MVP take longer',
        list: [
          'Scope that changes mid-build: every new feature pushes the launch back.',
          'Slow decisions: a week waiting for feedback is a week of no progress.',
          'Many user roles or integrations at once.',
          'Custom design for every screen before the product is proven.',
          'Waiting on third parties, such as payment gateway approval or app store review.',
        ],
      },
      {
        h2: 'How to get there faster',
        list: [
          'Decide what the MVP will not do, and write that down too.',
          'Have one person on your side who can make decisions quickly.',
          'Test each milestone as soon as it is ready, instead of at the end.',
          'Apply for payment gateways and developer accounts at the start, because approvals can take time.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I see progress while the MVP is being built?',
        a: 'You should. With my projects you get a live preview link from the first day and an update every one to two days.',
      },
      {
        q: 'What should happen after the MVP launches?',
        a: 'Watch how real users behave, fix what blocks them, and only then build the next most-requested feature.',
      },
    ],
    service: 'mvp-development',
  },
  {
    slug: 'shopify-vs-woocommerce',
    title: 'Shopify vs WooCommerce: which should a new online store choose?',
    metaTitle: 'Shopify vs WooCommerce: Which Should a New Store Choose?',
    description:
      'Shopify and WooCommerce compared for a new store: hosting, running costs, maintenance, security, apps and customisation, and which fits which kind of brand.',
    published: '2026-12-12',
    updated: '2026-12-12',
    answer:
      'For most new brands, Shopify is the better choice: it is hosted, secure and maintained for you, so you can focus on selling. WooCommerce makes sense mainly if you already run a WordPress site and have someone to look after hosting, updates and security.',
    blocks: [
      {
        h2: 'The core difference',
        paras: [
          'Shopify is a hosted platform: you pay a monthly plan and Shopify runs the servers, security, checkout and updates. WooCommerce is a free plugin for WordPress: the software costs nothing, but you choose and pay for hosting, and you are responsible for keeping WordPress, the theme and every plugin updated and secure.',
        ],
      },
      {
        h2: 'Side by side',
        list: [
          'Set-up: Shopify works as soon as you sign up; WooCommerce needs hosting, WordPress and the plugin installed and configured.',
          'Running costs: Shopify has a monthly plan, plus app subscriptions and, depending on how you take payments, transaction fees; WooCommerce costs hosting, premium plugins and developer time for maintenance.',
          'Maintenance and security: handled by Shopify; on WooCommerce it is your job, or your developer\'s.',
          'Customisation: both can be customised deeply. Shopify themes use Liquid; WooCommerce is built on WordPress and PHP.',
          'Checkout: Shopify\'s checkout is fast and trusted by shoppers; WooCommerce\'s depends on your theme, plugins and hosting.',
          'Content: WordPress is stronger for blog-heavy sites, though Shopify has a built-in blog that covers most stores.',
        ],
      },
      {
        h2: 'Which one I recommend, and why',
        paras: [
          'I build stores on Shopify and do not take on WooCommerce or PHP work, so take this with that in mind. For a brand launching its first store, Shopify removes a whole category of problems: hosting, security patches and plugin conflicts. That time goes into products, photos and marketing instead.',
          'MAKE MINE, a vegan beauty and fragrance brand, is a Shopify store I built from a blank theme: custom sections, a mega menu, wishlist, compare, shoppable videos and a cart drawer with a free-shipping progress bar. None of that needed a plugin stack to maintain.',
        ],
      },
      {
        h2: 'When WooCommerce is the better fit',
        list: [
          'You already have a large WordPress site and want to add a small shop to it.',
          'You have a developer on hand to maintain hosting, updates and security.',
          'You need a very unusual checkout or product model that Shopify\'s rules do not allow.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Shopify or WooCommerce cheaper?',
        a: 'WooCommerce itself is free, but hosting, premium plugins and maintenance add up. Shopify has a predictable monthly plan with hosting and security included. Compare the total yearly cost, not just the sign-up price.',
      },
      {
        q: 'Can I move from WooCommerce to Shopify later?',
        a: 'Yes. Products, customers and orders can be migrated to Shopify, and old URLs can be redirected so search rankings carry over.',
      },
    ],
    service: 'shopify-development',
  },
  {
    slug: 'react-native-vs-flutter',
    title: 'React Native vs Flutter: which should you choose for your app?',
    metaTitle: 'React Native vs Flutter: Which Should You Choose for Your App?',
    description:
      'React Native and Flutter compared: language, performance, code sharing with your website, hiring, and when each is the better choice for your app.',
    published: '2026-12-12',
    updated: '2026-12-12',
    answer:
      'Both build iOS and Android apps from one codebase, and both are good enough for almost any business app. Choose React Native if you have, or plan, a React or Next.js website and want to share code and developers; choose Flutter if mobile is your only product and you want pixel-identical custom UI on every device.',
    blocks: [
      {
        h2: 'The core difference',
        paras: [
          'React Native, from Meta, lets you write apps in JavaScript or TypeScript with React, and renders real native components on each platform. Flutter, from Google, uses the Dart language and draws every pixel with its own rendering engine, so the app looks the same everywhere.',
        ],
      },
      {
        h2: 'Side by side',
        list: [
          'Language: React Native uses TypeScript and React, the most common web stack; Flutter uses Dart, which is mostly used for Flutter itself.',
          'Code sharing with the web: React Native can share types, API clients and business logic with a React or Next.js website; Flutter shares less with a typical web stack.',
          'Look and feel: React Native uses each platform\'s native components; Flutter draws its own, which makes heavily custom designs consistent.',
          'Performance: both are fast enough for business apps, marketplaces, dashboards and chat. Heavy games and graphics are a different question.',
          'Hiring: React and TypeScript developers are easier to find, and the same people can work on web and mobile.',
        ],
      },
      {
        h2: 'Which one I recommend, and why',
        paras: [
          'I build mobile apps in React Native, so I am biased, but the reason is practical: most products I build also have a web side. With React Native, the app uses the same API, sign-in and TypeScript types as the website, and features move between web and mobile without being rewritten.',
          'If your product is mobile only and its value is in a highly custom interface, Flutter is a strong choice too.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is React Native good enough for production apps?',
        a: 'Yes. It is used for large production apps on both iOS and Android, and its newer architecture has closed most of the performance gap with fully native apps for business use cases.',
      },
      {
        q: 'Can one developer build both the app and the back end?',
        a: 'Yes. A full-stack developer who knows React can build the React Native app, the website and the shared API behind them.',
      },
    ],
    service: 'mobile-app-development',
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
