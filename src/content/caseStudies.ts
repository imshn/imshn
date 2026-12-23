// Long-form write-ups for each case study on /work/[slug].
// Only facts that can be checked against the live product, its repository or the
// project's own copy go here: no invented metrics, quotes or results.

export type CaseSection = { heading: string; paragraphs: string[] };

export const caseStudies: Record<string, CaseSection[]> = {
  makemine: [
    {
      heading: 'The brief',
      paragraphs: [
        'MAKE MINE is an Indian beauty and fragrance brand: liquid and bullet lipsticks, lip balms, lip and cheek tints, lip wipes, scented candles, chocolates and gift hampers. Every product is sold as vegan, cruelty-free and paraben-free, and the brand needed a store that said so clearly while still feeling like a fashion label rather than a pharmacy shelf.',
        'The store had to start from nothing. There was no theme to adapt and no old site to migrate, so the job covered the whole path: setting up the Shopify store, building the theme, adding every product and getting it ready for real orders.',
      ],
    },
    {
      heading: 'How the store is organised',
      paragraphs: [
        'Shoppers think in categories, so the navigation follows the way the range is actually bought. A mega menu under Shop splits Lips into liquid lipsticks, bullet lipsticks, lip balm, lip and cheek tints and lip wipes, with candles and fragrances, gifting and chocolates beside it. The lipstick bag charm, a signature product, gets its own top-level link so it is never more than one click away.',
        'Product pages carry the details that decide a beauty purchase: shade, price, stock status and the vegan and cruelty-free labels. Sold-out shades stay visible and are marked as sold out, so a returning customer can see their shade still exists instead of thinking it was dropped.',
      ],
    },
    {
      heading: 'Features built for how people buy beauty',
      paragraphs: [
        'Beauty shoppers compare shades and come back later, so the store has a wishlist and a compare view. The cart opens as a drawer instead of a separate page, which keeps people browsing, and it holds an order note and a shipping estimator so delivery questions are answered before checkout.',
        'Gifting matters for this brand, so hampers such as the lip and cheek cosmetic hamper sit in their own collection. Shoppable videos show products in use, and a newsletter sign-up offers a first-order discount to turn a first visit into a customer the brand can reach again. Coupon codes are surfaced in the cart so shoppers do not have to hunt for them.',
      ],
    },
    {
      heading: 'Content that answers questions before they are asked',
      paragraphs: [
        'A small brand loses sales to unanswered questions, so the store includes an FAQ covering processing and shipping timelines, the returns policy, cruelty-free status and bulk orders, plus About and Contact pages with a phone number and email. A Journal blog gives the brand a place to publish content that search engines can find.',
        'Customer testimonials sit on the home page, and the store is set up for Indian shoppers with prices in rupees.',
      ],
    },
    {
      heading: 'Why Shopify',
      paragraphs: [
        'For a product brand that needs to take payments, manage stock and run discounts without a developer on call, Shopify is the right base. All the custom work lives in the theme as sections, so the brand can rearrange the home page, swap banners and launch a new collection from the Shopify editor without touching code.',
      ],
    },
    {
      heading: 'Where it stands',
      paragraphs: [
        'The store is live at makemine.in and taking orders, with the full range, gifting, the Journal and the FAQ in place. If you sell a physical product and want a Shopify store that looks like your brand rather than a stock theme, this is the kind of build I do.',
      ],
    },
  ],

  pitchgenie: [
    {
      heading: 'The problem',
      paragraphs: [
        'Cold outreach works when each message reads like it was written for one person, and that is slow to do by hand. Most tools either send the same template to everyone or leave you juggling a spreadsheet, a mail client and a writing tool. PitchGenie puts the whole loop in one place: find and enrich leads, write a personal message with AI, send it on a schedule, and see who replied.',
      ],
    },
    {
      heading: 'What the product does',
      paragraphs: [
        'A user uploads leads as a CSV or spreadsheet, or pulls company details from a website with the built-in scraper. PitchGenie enriches each lead, then writes a personalised cold email or LinkedIn message for it with OpenAI, using what it learned about the company. The user can edit any draft, save templates and organise leads by status with notes.',
        'Messages go out as multi-step sequences, so a follow-up is sent automatically if there is no reply. Each user connects their own mailbox over SMTP for sending and IMAP for reading, and replies land in a shared inbox inside the app. Replies are analysed with AI so the user can see which ones are interested and act on those first. Opens and clicks are tracked, and a deliverability check helps keep messages out of spam.',
        'Results can be exported to CSV or sent to Notion, and an analytics view charts what is working.',
      ],
    },
    {
      heading: 'Built as a business, not a demo',
      paragraphs: [
        'PitchGenie runs as a real SaaS product. It has sign-up and onboarding, a guided tour for new users, teams with invites, and usage credits so each plan has clear limits. Subscription billing runs through Razorpay, which suits customers paying from India. There is a separate marketing website and the app itself, both live.',
      ],
    },
    {
      heading: 'Technical decisions',
      paragraphs: [
        'The app is built with Next.js and TypeScript, with API routes for each job: generating emails, sending, reading mail, scraping, tracking, billing and exports. Firebase handles authentication, the Firestore database and file storage, with security rules that only let a workspace\'s owner and members read its data. Sending and reading mail use the user\'s own mailbox, which keeps deliverability tied to their domain instead of a shared sending pool.',
        'AI generation is wrapped behind the product\'s own routes, so the model can be swapped or tuned without changing the interface, and every generation is counted against the user\'s credits.',
      ],
    },
    {
      heading: 'Where it stands',
      paragraphs: [
        'Both the website and the app are live, and the product covers the full outreach cycle from lead list to reply. If you have a SaaS idea that needs AI, payments, teams and a real backend, PitchGenie shows the scope I can take on end to end.',
      ],
    },
  ],

  dahlune: [
    {
      heading: 'Why I built it',
      paragraphs: [
        'Jewellers in Dubai and Kuwait sell in a particular way. Gold is priced by the gram at the day\'s rate, bridal sets are made to order, and most buyers want to ask a question on WhatsApp or see the piece in person before they pay. Most jewellery websites I looked at in the region either hide the price or look like a generic template. Dahlune is a concept store I designed and built to show what a jeweller\'s site can do instead. The brand, its products, prices and address are invented and labelled as such on every page.',
      ],
    },
    {
      heading: 'The design',
      paragraphs: [
        'The pages lead with photographs of the jewellery and use a quiet palette taken from the pieces themselves: dark velvet, warm stone and the gold. Headings are set in EB Garamond and the text in Jost, with plenty of space so nothing competes with the photography. The home page opens on a full-screen bridal photograph with one clear action, booking a private viewing, and a single scroll moment follows the making of a piece from drawing to delivery, with the picture changing as each step is read.',
      ],
    },
    {
      heading: 'Built for how gold is sold in the Gulf',
      paragraphs: [
        'Every product shows its karat, gold weight, making charge and stones, and the price is built from those numbers at the day\'s rate. A calculator on the home page lets a visitor pick 18K, 21K, 22K or 24K, set a weight and a making charge, and see the gold value, making, VAT and total. Prices are in AED.',
        'Ring and bangle sizes, metal choices and a sticky add-to-bag bar on phones are there on the product pages, along with a WhatsApp button that opens a message about that exact piece. The visit page has opening hours that show whether the boutique is open now in Dubai time, and a booking form with time slots and validation.',
      ],
    },
    {
      heading: 'English and Arabic',
      paragraphs: [
        'A switch in the header turns the store to Arabic and flips the whole layout right to left, including the menu, the drawers and the product grid. In this concept the main headings and navigation are translated; a live store would carry the full copy in both languages.',
      ],
    },
    {
      heading: 'Plain HTML, CSS and JavaScript',
      paragraphs: [
        'The store is written without a framework: static HTML pages, one stylesheet and one small script, so it loads fast and can be hosted anywhere. The bag and saved pieces are kept in the browser, the success moments play a small sparkle animation drawn for the site and played with lottie-web, and every page reports visits and actions such as add to bag, bookings and WhatsApp clicks to Google Analytics.',
      ],
    },
    {
      heading: 'Where it stands',
      paragraphs: [
        'The concept store is live and every page works on phones and desktops. For a real jeweller the same build connects to live gold rates, a stock system and a payment page, or moves onto Shopify when the catalogue grows. If you run a jewellery business and want a website that shows your pieces and your prices properly, this is the kind of work I do.',
      ],
    },
  ],

  'clock-out': [
    {
      heading: 'The brief',
      paragraphs: [
        'Umber is a platform for managing digital assets and their versions. For its stand at GITEX Dubai, 7 to 11 December 2026, Umber wanted a demo that visitors would actually play, and that would show the product working rather than just describe it. Clock Out! is that demo: a 3D endless runner where you escape the office.',
      ],
    },
    {
      heading: 'How the game plays',
      paragraphs: [
        'You run away from your desk across three lanes, dodging meetings, coworkers and the Boss. Arrow keys or A and D change lanes, Space jumps, and Down or S slides. Players pick a character and one of three pace settings, and the levels have themes, such as a Dubai office where kahwa and dates help you and kunafa and soda slow you down. It runs in the browser, so anyone at the stand could play without installing anything.',
      ],
    },
    {
      heading: 'The part that sells the product',
      paragraphs: [
        'Every character, obstacle and room in the game is a live asset in Umber. The game loads them from Umber when it starts, so when someone sets a new default version of an asset in Umber, the game shows it on the next refresh with no new build and no redeploy. At the stand that turns an abstract feature, version control for assets, into something people can see happen in a few seconds.',
      ],
    },
    {
      heading: 'Web and Android',
      paragraphs: [
        'The game itself is JavaScript and three.js. For mobile, a React Native app wraps the game for Android, with Firebase Analytics and Crashlytics added so crashes and usage can be tracked, and it was prepared for release on the Play Store.',
      ],
    },
    {
      heading: 'Where it stands',
      paragraphs: [
        'Clock Out! was Umber\'s demo at GITEX Dubai and is playable in the browser. If you need an interactive demo, a branded game or a 3D experience for an event or a product launch, this is the kind of work I build.',
      ],
    },
  ],

  'crypto-tracker': [
    {
      heading: 'The problem',
      paragraphs: [
        'Most crypto portfolio apps show one number: what your holdings are worth today. That is not enough for anyone who has to report profit and loss. When you buy the same coin several times at different prices and later sell part of it, the profit depends on which purchase that sale came from. Getting that right is what tax-lot accounting does.',
      ],
    },
    {
      heading: 'What I built',
      paragraphs: [
        'The tracker records every buy as its own lot, with the date, quantity and price. When a sale is entered, it is matched against specific lots, and the app calculates realised profit and loss per lot from the true cost basis. Holdings that have not been sold show unrealised profit and loss at the current price, so the user always sees both numbers side by side.',
        'Users can keep several portfolios, for example one per exchange or one per strategy, and live prices come from CoinGecko.',
      ],
    },
    {
      heading: 'Technical decisions',
      paragraphs: [
        'Accounting logic is where a small bug costs real money, so it lives in a typed Python backend built with FastAPI and SQLModel, where each calculation can be tested on its own. The database is PostgreSQL, hosted, because lots, sales and their links are relational data. The front end is Next.js, and Clerk handles sign-in so authentication did not need to be built from scratch.',
      ],
    },
    {
      heading: 'Who this is for',
      paragraphs: [
        'If your product has money logic that must be right every time, such as fintech dashboards, ledgers or reporting tools, this project shows how I approach it: a clear model of the data, the rules kept in one tested place, and an interface that shows the numbers people actually need.',
      ],
    },
  ],

  sable: [
    {
      heading: 'The problem',
      paragraphs: [
        'Most chat apps ask you to trust the company that runs the server. Sable is built so that trust is not needed: messages are encrypted on your device before they leave it, and the server only passes sealed data along. It cannot read what you send, even if it wanted to.',
      ],
    },
    {
      heading: 'What it does',
      paragraphs: [
        'Sable works like the messaging apps people already know. There is a contact list with online status, one thread per conversation, unread badges, typing indicators and sent and delivered ticks. You can send text, photos, videos, files up to 15 MB, audio, voice notes and your location. Messages can be reacted to, forwarded, deleted for yourself or deleted for everyone.',
        'Group chats encrypt every message separately for each member. Calls are peer-to-peer video over WebRTC, for two people or a group, with screen sharing, a presenting layout where the shared screen takes the stage, and a chat panel inside the call. Links get a preview card, and a synthesised ringtone plays for incoming calls without any audio files.',
      ],
    },
    {
      heading: 'How the encryption works',
      paragraphs: [
        'Each device creates its own key pair in the browser, and the private key cannot be exported. Two users derive a shared AES-256-GCM key, and every message is encrypted with a fresh random value before it is sent. The relay server only sees encrypted blobs and public keys. A safety code, a fingerprint of your public key, lets two people confirm over another channel that nobody is sitting in the middle.',
        'Call media flows directly between devices with WebRTC\'s own encryption; the relay only carries the signals that set up the call. TURN servers let calls connect across strict mobile networks.',
      ],
    },
    {
      heading: 'Architecture and hosting',
      paragraphs: [
        'The client is React with TypeScript, built with Vite and hosted on Vercel. The relay is Node.js with Socket.IO, hosted separately because a serverless platform cannot hold open WebSocket connections. With a database connected, the relay stores users, group rosters and messages as ciphertext only, one sealed copy per recipient, which gives chat history and offline delivery without ever storing readable messages. Sign-in can use passkeys, and push notifications reach users who are offline.',
      ],
    },
    {
      heading: 'Where it stands',
      paragraphs: [
        'Sable is live and the source code is public on GitHub. If your product needs real-time features, such as chat, calls, live updates or presence, or handles data that must stay private, this is the depth I build to.',
      ],
    },
  ],

  'claude-ide': [
    {
      heading: 'The problem',
      paragraphs: [
        'AI coding agents can change ten files in one go. Most tools then ask you to accept or reject one giant diff, which means either trusting all of it or throwing all of it away. Claude IDE is a macOS code editor built around the opposite idea: you review what the agent did at whatever level you want, a single line, a block, a file, a group of files or everything.',
      ],
    },
    {
      heading: 'How change review works',
      paragraphs: [
        'Before every agent turn, the IDE saves a complete snapshot of the working folder into git\'s own storage, without touching your branch, your staged files or your stash. After the turn it takes a second snapshot and compares the two, so new and deleted files are caught as well as edited ones.',
        'Each change can then be accepted or rejected. Rejecting is the only action that rewrites a file, and the file is rebuilt from the full list of lines, so accepting one line can never damage the lines around it. Changes also show inline in the normal editor, with a small accept and reject bar above each block.',
      ],
    },
    {
      heading: 'More than a diff viewer',
      paragraphs: [
        'The IDE scans each project when it opens, with no AI call, and gives the agent a short brief about the stack so it does not waste a turn exploring. Large requests become a plan that opens as a document, where you can comment on any part before approving it. Git actions can explain a change, write a commit message or draft a pull request description, all without staging or pushing anything on their own.',
        'Around that sits a full editor: a real debugger with breakpoints and variable inspection, multiple cursors and VS Code keybindings, search with a symbol index, an impact view that shows what might break if a file changes, a terminal running your own shell, Prettier formatting, a media viewer, and an API workbench with environments, assertions and Postman import.',
      ],
    },
    {
      heading: 'Built to run locally',
      paragraphs: [
        'Claude IDE is a native app built with Tauri and Rust, with a React and TypeScript interface, the Monaco editor and xterm.js for the terminal. It uses the agent installed on your own machine and handles no API keys, so code and credentials stay on the computer.',
      ],
    },
    {
      heading: 'Where it stands',
      paragraphs: [
        'The source code is public on GitHub. If you need a desktop app, developer tooling or an AI feature that has to be safe and reviewable rather than a black box, this project shows how I build it.',
      ],
    },
  ],

  minicloud: [
    {
      heading: 'The idea',
      paragraphs: [
        'Platforms like Vercel make deploying a web app as easy as connecting a repository, but your apps then live on someone else\'s infrastructure and pricing. MiniCloud is a self-hosted deployment platform in the same spirit: connect a GitHub repository, and it builds and runs the app in Docker on a server you control.',
      ],
    },
    {
      heading: 'What is built so far',
      paragraphs: [
        'Users sign up, go through onboarding and group their projects into workspaces. A project is created by importing a GitHub repository. Each project has its own pages for deployments, configuration and domains, and environment variables are managed per project.',
        'Builds run inside Docker containers, so each app is built in isolation with its own dependencies. Build logs stream to the dashboard while the build runs, so a failed build shows exactly which step broke instead of leaving the user guessing.',
      ],
    },
    {
      heading: 'Technical decisions',
      paragraphs: [
        'The dashboard is Next.js with TypeScript, using shadcn/ui components. Appwrite handles authentication and stores users, workspaces and projects, which kept the platform itself lean. The GitHub API is used to list and import repositories. Docker was chosen for builds because it gives the same build result on any server and keeps one project\'s build from affecting another.',
      ],
    },
    {
      heading: 'What comes next',
      paragraphs: [
        'MiniCloud is still in progress. The next steps on the roadmap are deploy-on-push, database provisioning and connections, request logs per route, and usage metrics. If you need an internal platform, a developer dashboard or tooling around Docker and GitHub, this is the kind of system I build.',
      ],
    },
  ],
};


/** A short call to action shown mid-page, right after the write-up, for the readers a case study is aimed at. */
export type CaseCta = {
  heading: string;
  text: string;
  /** Pre-filled WhatsApp message, so the visitor only has to press send. */
  whatsappText: string;
  guide?: { href: string; label: string };
};

export const caseCtas: Record<string, CaseCta> = {
  dahlune: {
    heading: 'Run a jewellery store?',
    text: 'I build jewellery websites like this for real stores: your pieces, your gold prices, WhatsApp enquiries and viewing bookings, in English and Arabic. Send me your current site or Instagram and I will tell you what I would change, free.',
    whatsappText: "Hi Shahnawaz, I saw Dahlune and I'd like a website for my jewellery store.",
    guide: { href: '/blog/website-development-cost-in-dubai', label: 'What a website costs in Dubai (2026)' },
  },
  pitchgenie: {
    heading: 'Have a SaaS or MVP idea?',
    text: 'I build products like this end to end for founders: sign-up, AI features, payments, teams and a real backend, with a live preview link from the first day. Send me your idea in a few lines and I will tell you what I would build first, free.',
    whatsappText: "Hi Shahnawaz, I saw PitchGenie and I'd like to build an MVP for my idea.",
    guide: { href: '/blog/how-much-does-an-mvp-cost', label: 'How much an MVP costs (2026)' },
  },
  makemine: {
    heading: 'Selling a product online?',
    text: 'I build Shopify stores like this one for D2C brands: a custom storefront that looks like your brand, not a stock theme, usually live in two to three weeks. Send me your current store or Instagram and I will tell you what I would change, free.',
    whatsappText: "Hi Shahnawaz, I saw the MAKE MINE store and I'd like a Shopify store for my brand.",
    guide: { href: '/blog/ecommerce-website-cost-in-india', label: 'What an ecommerce website costs in India (2026)' },
  },
};
