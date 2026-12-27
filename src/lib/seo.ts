import { site } from "@/data/site";

export const SITE_URL = "https://solodevx.vercel.app";

export const HOME_TITLE = "Solomon Isu — Freelance Full-Stack Web Developer | solo.devx";
export const HOME_DESCRIPTION =
  "Freelance full-stack web developer in Lagos, Nigeria, working remotely with clients in the UK, US, Europe and Nigeria. Fast, secure websites and web apps built with Next.js, React and TypeScript.";

export const STUDIO_TITLE = "Hire a Freelance Web Developer — solo.devx Studio";
export const STUDIO_DESCRIPTION =
  "Websites, web apps, online stores and security reviews for businesses worldwide. Remote freelance web development from Lagos, Nigeria, with clear quotes and timelines.";

// What the services are called, for search engines
const SERVICES = [
  "Website design and development",
  "Web application development",
  "E-commerce development",
  "Website security testing",
  "AI chatbot integration",
  "Website maintenance and support",
];

const AREAS = ["Worldwide", "United Kingdom", "United States", "Canada", "Europe", "Nigeria"];

// One connected description of the site, the person and the business (JSON-LD @graph)
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "solo.devx",
        description: HOME_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Solomon Isu",
        alternateName: ["solo.devx", "Chukwunnoso Solomon Isu"],
        url: SITE_URL,
        image: `${SITE_URL}/founder.webp`,
        jobTitle: "Freelance Full-Stack Web Developer",
        description: HOME_DESCRIPTION,
        email: `mailto:${site.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "University of Benin" },
        knowsAbout: [
          "Web development",
          "Full-stack development",
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "MongoDB",
          "Web security",
          "OWASP Top 10",
          "AI integration",
        ],
        knowsLanguage: ["English", "Yoruba", "Igbo"],
        sameAs: site.socials.map((s) => s.href),
        worksFor: { "@id": `${SITE_URL}/studio#business` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/studio#business`,
        name: "solo.devx Studio",
        url: `${SITE_URL}/studio`,
        description: STUDIO_DESCRIPTION,
        image: `${SITE_URL}/opengraph-image.jpg`,
        logo: `${SITE_URL}/solodevx-logo.png`,
        email: site.email,
        telephone: `+${site.whatsapp}`,
        founder: { "@id": `${SITE_URL}/#person` },
        foundingDate: "2019",
        address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
        areaServed: AREAS.map((name) => ({ "@type": "Place", name })),
        availableLanguage: ["English"],
        ...(site.available ? { slogan: "Available for new projects, remote worldwide" } : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Web development services",
          itemListElement: SERVICES.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      },
    ],
  };
}

// JSON for a <script type="application/ld+json">, safe to put in the page
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");