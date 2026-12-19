export const services = [
  {
    code: "MOD-01",
    title: "Websites",
    blurb: "Fast, sharp sites for businesses and brands.",
    items: ["Company & landing pages", "Online stores", "SEO and speed tuned", "Easy to update"],
    load: 0.92,
  },
  {
    code: "MOD-02",
    title: "Web apps",
    blurb: "Products with logins, dashboards and real data.",
    items: [
      "Dashboards & admin panels",
      "Accounts & sign-in",
      "Databases & APIs",
      "Uploads, email, payments",
    ],
    load: 0.86,
  },
  {
    code: "MOD-03",
    title: "Security",
    blurb: "I test what I build, and what you've already built.",
    items: [
      "Site security review",
      "OWASP Top 10 checks",
      "Hardened forms & auth",
      "Plain-English report",
    ],
    load: 0.74,
  },
  {
    code: "MOD-04",
    title: "AI",
    blurb: "Useful AI features, not gimmicks.",
    items: [
      "Chatbots that know your business",
      "AI inside your app",
      "Workflow automations",
      "Gemini & OpenAI APIs",
    ],
    load: 0.8,
  },
];

export type Mission = {
  slug: string;
  name: string;
  kind: "client" | "personal";
  year: number;
  service: string;
  industry: string;
  summary: string;
  stack: string[];
  live?: string;
  logo?: string;
  image?: string;
  mobile?: string;
};

// Only finished, live work goes here
export const missions: Mission[] = [
  {
    slug: "gilbert-constructions",
    name: "Gilbert Constructions",
    kind: "client",
    year: 2024,
    service: "Corporate Website",
    industry: "Construction & Remodeling",
    summary:
      "A bold, fast corporate website for Gilbert Constructions, a construction and remodeling firm in Benin City. It showcases their services and completed projects, builds trust with new clients, and turns visitors into quote requests.",
    stack: ["Next.js", "Tailwind", "Framer Motion", "shadcn/ui"],
    live: "https://www.gilbertconstructions.com.ng",
    logo: "/testimonials/gilbert.jpg",
    image: "/studio/work/gilbert.webp",
    mobile: "/studio/work/gilbert-mobile.webp",
  },
  {
    slug: "crowns-and-auras",
    name: "Crowns & Auras",
    kind: "client",
    year: 2026,
    service: "Online Store",
    industry: "Fragrance & Beauty",
    summary:
      "A luxury online store for Crowns & Auras, a perfume brand. Shoppers browse by scent family and brand, explore detailed product pages and sign in securely, on a design built to sell on mobile first.",
    stack: ["Next.js", "MongoDB", "Zod", "JWT auth"],
    live: "https://crowns-and-auras.vercel.app",
    image: "/studio/work/crowns-and-auras.webp",
    mobile: "/studio/work/crowns-and-auras-mobile.webp",
  },
  {
    slug: "venarium",
    name: "Venarium",
    kind: "personal",
    year: 2026,
    service: "Web Application",
    industry: "Productivity & Careers",
    summary:
      "A Kanban-style job application tracker. Job seekers drag each application from Wishlist to Offer, with secure sign-in, Google login, email verification and profile uploads.",
    stack: ["Next.js", "Better Auth", "MongoDB", "dnd-kit", "Cloudinary"],
    live: "https://venarium-job-application-tracker.vercel.app",
    image: "/studio/work/venarium.webp",
    mobile: "/studio/work/venarium-mobile.webp",
  },
];

export const steps = [
  {
    title: "Discover",
    tag: "Goals, users and scope.",
    text: "We talk. I learn your goals, your users and what “done” looks like.",
    does: [
      "A kick-off call about your goals and audience",
      "A clear list of features and pages",
      "A timeline you can hold me to",
      "A fixed quote, no surprise costs",
    ],
  },
  {
    title: "Design",
    tag: "See it before it's built.",
    text: "Wireframes first, then the real look. You see it before a line of code.",
    does: [
      "Wireframes for every page",
      "A look built around your brand",
      "Designs for desktop and mobile",
      "A clickable prototype to test",
    ],
  },
  {
    title: "Architect",
    tag: "Stack, data, security.",
    text: "Stack, data and security planned up front, so it scales and stays safe.",
    does: [
      "The right stack and hosting",
      "Database and data flow planned",
      "Security built in from day one",
      "Speed and SEO planned early",
    ],
  },
  {
    title: "Build",
    tag: "Weekly progress.",
    text: "Weekly progress you can click on. No disappearing for a month.",
    does: [
      "Weekly progress with a live preview link",
      "Works on every screen",
      "Clean, documented code",
      "Payments, forms and dashboards tested",
    ],
  },
  {
    title: "Launch",
    tag: "Tested, secured, live.",
    text: "Tested, secured, then shipped. Domain, hosting and analytics handled.",
    does: [
      "Tested on every browser and device",
      "Security checks before go-live",
      "Domain, hosting and analytics set up",
      "A handover walkthrough",
    ],
  },
  {
    title: "Support",
    tag: "Here after launch.",
    text: "Fixes, updates and new features after launch, on the plan we agree.",
    does: ["Bug fixes after launch", "Updates and new features", "Backups and uptime monitoring"],
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  photo?: string; // a photo of the person (portrait) works best
  logo?: string; // small company logo on the card
  stats?: [string, string][];
};

// Section stays hidden until there are at least 2 quotes.
// Cleaned-up wording of what each client told me. Show each client their line before launch.
export const testimonials: Testimonial[] = [
  {
    name: "Gilbert Construction",
    role: "CEO · Construction & Remodeling, Benin City",
    logo: "/testimonials/gilbert.jpg",
    photo: "/testimonials/gilbert-ceo.webp",
    quote:
      "Thank you for building our website. It did exactly what we wanted: we can now reach clients who aren't on social media, and they can see our work and contact us directly.",
    stats: [
      ["PROJECT", "Corporate website"],
      ["SECTOR", "Construction"],
    ],
  },
  {
    name: "Crowns and Auras",
    role: "CEO · Online perfume store, Lagos",
    photo: "/testimonials/crowns-ceo.webp",
    quote:
      "The website is lovely. It looks good, it's easy to use, and it's exactly what I wanted for my perfume business.",
    stats: [
      ["PROJECT", "Online store"],
      ["SECTOR", "Fragrance & beauty"],
    ],
  },
];

export type Tool = {
  name: string;
  kind: "build" | "break";
  level: 1 | 2 | 3 | 4 | 5;
  is: string;
  note: string;
};

export const tools: Tool[] = [
  {
    name: "React",
    kind: "build",
    level: 3,
    is: "The library I build interfaces with.",
    note: "Every interface I build starts here. I split screens into small reusable components, so features stay easy to add and bugs stay easy to find.",
  },
  {
    name: "Next.js",
    kind: "build",
    level: 4,
    is: "My main framework: pages, APIs and SEO in one.",
    note: "My main framework for client sites and web apps. It handles pages, APIs and SEO in one project, and keeps sites fast with server rendering.",
  },
  {
    name: "TypeScript",
    kind: "build",
    level: 3,
    is: "JavaScript with types, so bugs show up early.",
    note: "I write almost everything in TypeScript. Types catch mistakes before they reach your users and make big codebases safe to change.",
  },
  {
    name: "JavaScript",
    kind: "build",
    level: 3,
    is: "The language of the web.",
    note: "The language every browser speaks. I use it for interactions, animations and anything that needs to react to the user in real time.",
  },
  {
    name: "Tailwind CSS",
    kind: "build",
    level: 2,
    is: "Fast, consistent styling.",
    note: "How I style most projects. It keeps spacing, colors and type consistent across every page and makes responsive layouts quick to build.",
  },
  {
    name: "Node.js",
    kind: "build",
    level: 3,
    is: "JavaScript on the server.",
    note: "Runs JavaScript on the server. I use it for APIs, background jobs and integrations like payments and email.",
  },
  {
    name: "Express",
    kind: "build",
    level: 2,
    is: "Lightweight API server.",
    note: "A small, flexible server framework. I reach for it when a project needs a simple, fast API without extra weight.",
  },
  {
    name: "MongoDB",
    kind: "build",
    level: 3,
    is: "Flexible document database.",
    note: "A flexible document database. Good for products whose data changes shape often, like catalogs, profiles and content.",
  },
  {
    name: "PostgreSQL",
    kind: "build",
    level: 3,
    is: "Solid relational database.",
    note: "A reliable relational database for data that must stay consistent: orders, payments, users and anything with strict rules.",
  },
  {
    name: "Prisma",
    kind: "build",
    level: 2,
    is: "Typed database access.",
    note: "Typed access to the database. It makes queries safer, keeps the schema in code and makes changes easy to roll out.",
  },
  {
    name: "Better Auth",
    kind: "build",
    level: 3,
    is: "Sign-in, sessions and OAuth.",
    note: "Handles sign-in, sessions, Google login and email verification, so user accounts are secure from day one.",
  },
  {
    name: "Cloudinary",
    kind: "build",
    level: 2,
    is: "Image upload and delivery.",
    note: "Stores, resizes and delivers images fast. Product photos and uploads load quickly on any device.",
  },
  {
    name: "Three.js",
    kind: "build",
    level: 4,
    is: "3D and WebGL on the web.",
    note: "3D on the web. I use it for interactive scenes, product views and effects like the ones on this page.",
  },
  {
    name: "GSAP",
    kind: "build",
    level: 3,
    is: "Timeline animation.",
    note: "A timeline animation library. It powers smooth scroll effects, reveals and transitions that feel polished, not jumpy.",
  },
  {
    name: "Vercel AI SDK",
    kind: "build",
    level: 3,
    is: "Streaming AI chat in apps.",
    note: "Adds streaming AI chat and assistants to web apps, with answers that appear word by word like a real conversation.",
  },
  {
    name: "Gemini API",
    kind: "build",
    level: 3,
    is: "Google's AI models via API.",
    note: "Google's AI models. I use them to build assistants, summarise content and add smart features to products.",
  },
  {
    name: "Python",
    kind: "build",
    level: 3,
    is: "Scripts, data and security tools.",
    note: "My go-to for scripts, automation and security tooling. Great for quick tools, scraping and data work.",
  },
  {
    name: "Docker",
    kind: "build",
    level: 4,
    is: "Same environment everywhere.",
    note: "Packages an app with everything it needs, so it runs the same on my laptop, a test server and in production.",
  },
  {
    name: "Git",
    kind: "build",
    level: 2,
    is: "Version history for code.",
    note: "Version history for every line of code. Every change is tracked, reviewed and easy to undo if something breaks.",
  },
  {
    name: "GitHub",
    kind: "build",
    level: 3,
    is: "Where code, reviews and CI live.",
    note: "Where my code lives. Reviews, issues and automated checks run there before anything goes live.",
  },
  {
    name: "Vercel",
    kind: "build",
    level: 1,
    is: "Hosting with one-push deploys.",
    note: "Hosting with one-push deploys. Every change gets a preview link, and the live site updates in seconds.",
  },
  {
    name: "Figma",
    kind: "build",
    level: 2,
    is: "Where designs start.",
    note: "Where designs start. I map pages, build the look and share clickable prototypes before writing code.",
  },
  {
    name: "Kali Linux",
    kind: "break",
    level: 5,
    is: "Linux built for security testing.",
    note: "A Linux system built for security testing. It holds the toolkit I use to find weak spots before attackers do.",
  },
  {
    name: "Bash",
    kind: "break",
    level: 3,
    is: "Command-line scripting.",
    note: "The command line. I use it to automate tasks, chain security tools together and move fast on servers.",
  },
  {
    name: "Burp Suite",
    kind: "break",
    level: 4,
    is: "Intercepts and tests web traffic.",
    note: "Sits between the browser and a website to inspect and change requests. My main tool for testing web app security.",
  },
  {
    name: "OWASP ZAP",
    kind: "break",
    level: 3,
    is: "Free web app scanner.",
    note: "A free web app scanner. It crawls a site and flags common problems like weak headers and injection points.",
  },
  {
    name: "Nmap",
    kind: "break",
    level: 3,
    is: "Maps open ports and services.",
    note: "Maps a network: which machines are up, which ports are open and what services they run.",
  },
  {
    name: "Wireshark",
    kind: "break",
    level: 4,
    is: "Reads network traffic packet by packet.",
    note: "Reads network traffic packet by packet, so I can see exactly what data moves and spot anything leaking.",
  },
  {
    name: "Metasploit",
    kind: "break",
    level: 5,
    is: "Framework for testing known exploits.",
    note: "A framework for testing known exploits in a safe, controlled way, to prove whether a weakness is real.",
  },
  {
    name: "Gobuster",
    kind: "break",
    level: 2,
    is: "Finds hidden paths on a site.",
    note: "Finds hidden pages, folders and subdomains that a site forgot to protect.",
  },
  {
    name: "SQLmap",
    kind: "break",
    level: 4,
    is: "Tests for SQL injection.",
    note: "Tests forms and URLs for SQL injection, one of the most common ways databases get breached.",
  },
  {
    name: "Hashcat",
    kind: "break",
    level: 4,
    is: "Tests password strength.",
    note: "Tests how strong passwords really are by trying to crack their hashes. Weak passwords show up fast.",
  },
  {
    name: "TryHackMe",
    kind: "break",
    level: 2,
    is: "Hands-on hacking labs.",
    note: "Hands-on hacking labs where I practise real attacks and defences step by step.",
  },
  {
    name: "Hack The Box",
    kind: "break",
    level: 4,
    is: "Harder hacking labs.",
    note: "Harder hacking labs with realistic machines. It keeps my offensive skills sharp.",
  },
];

export const faqs = [
  {
    q: "How much does a project cost?",
    a: "There's no fixed price list. Every project is different, so we talk first, then I send a clear quote for exactly what you need.",
  },
  {
    q: "How long does it take?",
    a: "A simple website is usually 1–3 weeks. A web app is usually 4–10 weeks. You get a timeline before anything starts.",
  },
  {
    q: "How do payments work?",
    a: "50% upfront to start, 50% at launch. Nothing goes live until you're happy with it.",
  },
  {
    q: "Do you work with clients outside Nigeria?",
    a: "Yes. I work remotely from Lagos (WAT, GMT+1) with clients anywhere.",
  },
  {
    q: "Is security really included?",
    a: "Yes. Before launch I test my builds against common attacks like the OWASP Top 10. I can also review a site you already have.",
  },
  {
    q: "What happens after launch?",
    a: "I stay on for fixes, updates and new features. What's included depends on the support plan we agree.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your goals, any brand assets and examples you like. If you don't have them yet, we sort it out together in Discover.",
  },
  {
    q: "Can you redesign my current site?",
    a: "Yes. I can rebuild it, keep what works, and make it faster, safer and easier to update.",
  },
];

export const languages = {
  speaks: [
    ["English", "Hello"],
    ["Yorùbá", "Ẹ n lẹ́"],
    ["Igbo", "Ndewo"],
  ],
  learning: [["Spanish", "Hola"]],
  radar: [
    ["Latin", "Salve"],
    ["Italian", "Ciao"],
    ["French", "Bonjour"],
    ["Portuguese", "Olá"],
    ["Chinese", "你好"],
    ["Japanese", "こんにちは"],
    ["Korean", "안녕하세요"],
    ["Russian", "Привет"],
    ["Greek", "Γεια σου"],
    ["Zulu", "Sawubona"],
    ["Swahili", "Habari"],
    ["Elvish", "Mae govannen"],
    ["High Valyrian", "Rytsas"],
  ],
};

export const SPOTIFY_URL = "https://open.spotify.com/user/31zd7jzv4rak7npxmrzxziml3i3u";
export const SPOTIFY_PLAYLIST = "4VVW8Esf378aOj7rFgtLhX";

// After hours: what's on the console. NOW = playing, NEXT = waiting on it
export const games: { title: string; note: string; tag: "NOW" | "NEXT" }[] = [
  { title: "Ghost of Tsushima", note: "Wind, katanas and standoffs.", tag: "NOW" },
  { title: "Assassin's Creed", note: "Rooftops and leaps of faith.", tag: "NOW" },
  { title: "The Witcher 3", note: "Contracts, Gwent and monsters.", tag: "NEXT" },
  { title: "Red Dead Redemption 2", note: "Slow rides out west.", tag: "NEXT" },
];