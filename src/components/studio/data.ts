export const services = [
  {
    code: "MOD-01",
    title: "Websites",
    blurb: "Fast, modern websites for businesses and brands.",
    items: [
      "Company and landing pages",
      "Online stores",
      "SEO and performance optimisation",
      "Easy content management",
    ],
    load: 0.92,
  },
  {
    code: "MOD-02",
    title: "Web apps",
    blurb: "Custom applications with accounts, dashboards and dynamic data.",
    items: [
      "Dashboards and admin panels",
      "User accounts and authentication",
      "Databases and APIs",
      "File uploads, email and payments",
    ],
    load: 0.86,
  },
  {
    code: "MOD-03",
    title: "Security",
    blurb: "I test what I build, and what you've already built.",
    items: [
      "Web application security reviews",
      "OWASP Top 10 checks",
      "Authentication and form security",
      "Clear security reports",
    ],
    load: 0.74,
  },
  {
    code: "MOD-04",
    title: "AI",
    blurb: "Useful AI features, not gimmicks.",
    items: [
      "Business-focused AI chatbots",
      "AI integrations for web applications",
      "Workflow automation",
      "Gemini and OpenAI APIs",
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
      "A modern corporate website for Gilbert Constructions, a construction and remodelling company in Benin City. It showcases its services and completed projects while helping prospective clients make enquiries.",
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
      "An e-commerce platform for a fragrance retailer. Customers can browse products by scent family and brand, explore detailed product pages and access secure accounts through a mobile-first shopping experience.",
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
      "A Kanban-based job application tracker. Users can organise applications, track progress and manage opportunities through secure authentication, Google login, email verification and profile uploads.",
    stack: ["Next.js", "Better Auth", "MongoDB", "dnd-kit", "Cloudinary"],
    live: "https://venarium-job-application-tracker.vercel.app",
    image: "/studio/work/venarium.webp",
    mobile: "/studio/work/venarium-mobile.webp",
  },
  {
    slug: "ugbee",
    name: "ugbeé",
    kind: "personal",
    year: 2026,
    service: "Web Application",
    industry: "Design Tools",
    summary:
      "A free website screenshot generator. Paste a link, scroll to the part you want and download it inside realistic iPhone, Galaxy, Pixel, iPad and MacBook mockups. No sign-up, no watermark, and images stay on your device.",
    stack: ["React", "Vite", "Three.js", "Puppeteer", "Vercel"],
    live: "https://ugbee.vercel.app",
    logo: "/studio/work/ugbee-logo.webp",
    image: "/studio/work/ugbee.webp",
    mobile: "/studio/work/ugbee-mobile.webp",
  },
];

export const steps = [
  {
    title: "Discover",
    tag: "Goals, users and scope.",
    text: "We discuss your goals, audience and project requirements before defining the scope.",
    does: [
      "Project kick-off and requirements discussion",
      "Target audience and objectives",
      "Features and page specifications",
      "Timeline and project quotation",
    ],
  },
  {
    title: "Design",
    tag: "See it before it's built.",
    text: "Wireframes first, followed by visual designs you can review before development begins.",
    does: [
      "Page wireframes",
      "Visual direction and branding",
      "Desktop and mobile layouts",
      "Interactive prototype",
    ],
  },
  {
    title: "Architect",
    tag: "Stack, data, security.",
    text: "Technology, data architecture and security are planned to support performance and growth.",
    does: [
      "Technology stack selection",
      "Database and data architecture",
      "Security planning",
      "Performance and SEO considerations",
    ],
  },
  {
    title: "Build",
    tag: "Weekly progress.",
    text: "Follow development through regular updates and working previews.",
    does: [
      "Regular development updates",
      "Responsive implementation",
      "Clean, maintainable code",
      "Feature and functionality testing",
    ],
  },
  {
    title: "Launch",
    tag: "Tested, secured, live.",
    text: "Thorough testing, deployment and configuration of your domain, hosting and analytics.",
    does: [
      "Cross-browser and device testing",
      "Security checks",
      "Domain and hosting configuration",
      "Deployment and handover",
    ],
  },
  {
    title: "Support",
    tag: "Here after launch.",
    text: "Ongoing fixes, updates and improvements under an agreed support plan.",
    does: ["Post-launch bug fixes", "Updates and improvements", "Backups and uptime monitoring"],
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
    note: "I build interfaces with reusable components, keeping applications organised and easier to maintain.",
  },
  {
    name: "Next.js",
    kind: "build",
    level: 4,
    is: "My main framework: pages, APIs and SEO in one.",
    note: "My primary framework for building websites and full-stack web applications.",
  },
  {
    name: "TypeScript",
    kind: "build",
    level: 3,
    is: "JavaScript with types, so bugs show up early.",
    note: "Adds static typing to JavaScript, helping catch errors and maintain reliable code.",
  },
  {
    name: "JavaScript",
    kind: "build",
    level: 3,
    is: "The language of the web.",
    note: "I use it to build interactive interfaces and dynamic web experiences.",
  },
  {
    name: "Tailwind CSS",
    kind: "build",
    level: 2,
    is: "Fast, consistent styling.",
    note: "My preferred styling framework for building consistent, responsive interfaces.",
  },
  {
    name: "Node.js",
    kind: "build",
    level: 3,
    is: "JavaScript on the server.",
    note: "I use it to build server-side applications, APIs and integrations.",
  },
  {
    name: "Express",
    kind: "build",
    level: 2,
    is: "Lightweight API server.",
    note: "A lightweight framework for building APIs and backend services.",
  },
  {
    name: "MongoDB",
    kind: "build",
    level: 3,
    is: "Flexible document database.",
    note: "A document database suited to flexible application data and content management.",
  },
  {
    name: "PostgreSQL",
    kind: "build",
    level: 3,
    is: "Solid relational database.",
    note: "A relational database for structured data and applications requiring consistency.",
  },
  {
    name: "Prisma",
    kind: "build",
    level: 2,
    is: "Typed database access.",
    note: "Simplifies database access through a type-safe development interface.",
  },
  {
    name: "Better Auth",
    kind: "build",
    level: 3,
    is: "Sign-in, sessions and OAuth.",
    note: "Handles authentication, sessions and account management in web applications.",
  },
  {
    name: "Cloudinary",
    kind: "build",
    level: 2,
    is: "Image upload and delivery.",
    note: "Stores, optimises and delivers images and other media.",
  },
  {
    name: "Three.js",
    kind: "build",
    level: 4,
    is: "3D and WebGL on the web.",
    note: "Used to create interactive 3D experiences directly in the browser.",
  },
  {
    name: "GSAP",
    kind: "build",
    level: 3,
    is: "Timeline animation.",
    note: "Powers animations, transitions and interactive scrolling experiences.",
  },
  {
    name: "Vercel AI SDK",
    kind: "build",
    level: 3,
    is: "Streaming AI chat in apps.",
    note: "Helps integrate AI-powered chat and streaming responses into web applications.",
  },
  {
    name: "Gemini API",
    kind: "build",
    level: 3,
    is: "Google's AI models via API.",
    note: "Provides access to Google's AI models for application integrations.",
  },
  {
    name: "Python",
    kind: "build",
    level: 3,
    is: "Scripts, data and security tools.",
    note: "I use it for scripting, automation and security-related tools.",
  },
  {
    name: "Docker",
    kind: "build",
    level: 4,
    is: "Same environment everywhere.",
    note: "Packages applications and their dependencies into portable containers.",
  },
  {
    name: "Git",
    kind: "build",
    level: 2,
    is: "Version history for code.",
    note: "Tracks code changes and makes collaboration and version management easier.",
  },
  {
    name: "GitHub",
    kind: "build",
    level: 3,
    is: "Where code, reviews and CI live.",
    note: "Hosts repositories and supports code reviews, issues and project collaboration.",
  },
  {
    name: "Vercel",
    kind: "build",
    level: 1,
    is: "Hosting with one-push deploys.",
    note: "Deploys and hosts websites with automated builds and preview environments.",
  },
  {
    name: "Figma",
    kind: "build",
    level: 2,
    is: "Where designs start.",
    note: "Used to design interfaces, plan layouts and create interactive prototypes.",
  },
  {
    name: "Kali Linux",
    kind: "break",
    level: 5,
    is: "Linux built for security testing.",
    note: "A Linux distribution containing tools for penetration testing and security research.",
  },
  {
    name: "Bash",
    kind: "break",
    level: 3,
    is: "Command-line scripting.",
    note: "I use it to automate tasks and work efficiently through the command line.",
  },
  {
    name: "Burp Suite",
    kind: "break",
    level: 4,
    is: "Intercepts and tests web traffic.",
    note: "Used to inspect and analyse HTTP traffic during web application security testing.",
  },
  {
    name: "OWASP ZAP",
    kind: "break",
    level: 3,
    is: "Free web app scanner.",
    note: "A web application security scanner for identifying common vulnerabilities.",
  },
  {
    name: "Nmap",
    kind: "break",
    level: 3,
    is: "Maps open ports and services.",
    note: "Maps networks and identifies active hosts, open ports and running services.",
  },
  {
    name: "Wireshark",
    kind: "break",
    level: 4,
    is: "Reads network traffic packet by packet.",
    note: "Analyses network traffic to understand communication and identify potential issues.",
  },
  {
    name: "Metasploit",
    kind: "break",
    level: 5,
    is: "Framework for testing known exploits.",
    note: "A framework for testing and validating security vulnerabilities.",
  },
  {
    name: "Gobuster",
    kind: "break",
    level: 2,
    is: "Finds hidden paths on a site.",
    note: "Used to discover directories, files and subdomains during security assessments.",
  },
  {
    name: "SQLmap",
    kind: "break",
    level: 4,
    is: "Tests for SQL injection.",
    note: "Automates the detection and testing of SQL injection vulnerabilities.",
  },
  {
    name: "Hashcat",
    kind: "break",
    level: 4,
    is: "Tests password strength.",
    note: "Used to audit password strength through password hash analysis.",
  },
  {
    name: "TryHackMe",
    kind: "break",
    level: 2,
    is: "Hands-on hacking labs.",
    note: "An interactive platform for practising cybersecurity through guided labs.",
  },
  {
    name: "Hack The Box",
    kind: "break",
    level: 4,
    is: "Harder hacking labs.",
    note: "Provides practical cybersecurity challenges and penetration-testing environments.",
  },
];

export const faqs = [
  {
    q: "How much does a project cost?",
    a: "Every project has different requirements. We discuss your needs first, then I provide a clear quotation based on the agreed scope.",
  },
  {
    q: "How long does it take?",
    a: "A standard website typically takes 1–3 weeks, while a web application may take 4–10 weeks. You'll receive a project timeline before development begins.",
  },
  {
    q: "How do payments work?",
    a: "Projects typically require 50% upfront and 50% upon completion, before deployment. Payment terms are agreed upon before work begins.",
  },
  {
    q: "Do you work with clients outside Nigeria?",
    a: "Yes. I work remotely from Lagos (WAT, GMT+1) with clients anywhere.",
  },
  {
    q: "Is security really included?",
    a: "Security is considered throughout development. I also test my builds against common vulnerabilities, including those identified in the OWASP Top 10. Existing websites can be reviewed separately.",
  },
  {
    q: "What happens after launch?",
    a: "I provide post-launch fixes, updates and new features under an agreed support arrangement.",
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
  { title: "Assassin's Creed Brotherhood", note: "Rooftops and leaps of faith.", tag: "NOW" },
  { title: "Sleeping Dogs", note: "Hong Kong streets and kung fu.", tag: "NOW" },
  { title: "Ghost of Tsushima", note: "Wind, katanas and standoffs.", tag: "NEXT" },
  { title: "Red Dead Redemption 2", note: "Slow rides out west.", tag: "NEXT" },
];