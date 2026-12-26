export type ProjectType = "Client work" | "Product" | "Lab";

export type Project = {
  slug: string; // used in the link: /work/<slug>
  name: string;
  summary: string;
  type: ProjectType;
  stack: string[];
  year: number;
  status: "Live" | "In progress";
  live?: string; // ? = optional
  repo?: string;
  image?: string; // desktop screenshot — leave out until you have it
};

export const projects: Project[] = [
  {
    slug: "crowns-and-auras",
    name: "Crowns & Auras",
    summary: "E-commerce store for a fragrance retailer.",
    type: "Client work",
    stack: ["Next.js", "MongoDB", "Zod", "JWT auth"],
    year: 2026,
    status: "Live",
    live: "https://crowns-and-auras.vercel.app",
    repo: "https://github.com/solodevx/crowns-and-auras",
    image: "/studio/work/crowns-and-auras.webp",
  },
  {
    slug: "venarium",
    name: "Venarium",
    summary: "Kanban-based job application tracker.",
    type: "Product",
    stack: ["Next.js", "Better Auth", "MongoDB", "dnd-kit", "Cloudinary"],
    year: 2026,
    status: "Live",
    live: "https://venarium-job-application-tracker.vercel.app",
    repo: "https://github.com/solodevx/venarium-job-application-tracker",
    image: "/studio/work/venarium.webp",
  },
  {
    slug: "ugbee",
    name: "ugbeé",
    summary: "Free website screenshot and device mockup generator.",
    type: "Product",
    stack: ["React", "Vite", "Three.js", "Puppeteer", "Vercel"],
    year: 2026,
    status: "Live",
    live: "https://ugbee.vercel.app",
    repo: "https://github.com/solodevx/ugbee-website-screenshot-generator",
    image: "/studio/work/ugbee.webp",
  },
  {
    slug: "middleman-real-estate",
    name: "Middleman Real Estate",
    summary: "Property listings platform for Nigerian cities.",
    type: "Client work",
    stack: ["Next.js", "Better Auth", "MongoDB", "Leaflet", "Cloudinary"],
    year: 2025,
    status: "In progress",
    repo: "https://github.com/solodevx/middleman-real-estate",
  },
  {
    slug: "gilbert-constructions",
    name: "Gilbert Constructions",
    summary: "Website for a construction and remodelling company in Benin City.",
    type: "Client work",
    stack: ["Next.js", "Tailwind", "Framer Motion", "shadcn/ui"],
    year: 2024,
    status: "Live",
    live: "https://www.gilbertconstructions.com.ng",
    repo: "https://github.com/solodevx/gilbert-constructions",
    image: "/studio/work/gilbert.webp",
  },
];