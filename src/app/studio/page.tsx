import type { Metadata } from "next";
import localFont from "next/font/local";
import { STUDIO_DESCRIPTION, STUDIO_TITLE, ldJson } from "@/lib/seo";
import { faqs } from "@/components/studio/data";
import { StudioHero } from "@/components/studio/studio-hero";
import { StudioFX } from "@/components/studio/studio-fx";
import { DepthFx } from "@/components/studio/depth-fx";
import { ScrollParticles } from "@/components/studio/scroll-particles";
import { Services } from "@/components/studio/sections/services";
import { Cases } from "@/components/studio/sections/cases";
import { Process } from "@/components/studio/sections/process";
import { Testimonials } from "@/components/studio/sections/testimonials";
import { Tools } from "@/components/studio/sections/tools";
import { Faq } from "@/components/studio/sections/faq";
import { Quote } from "@/components/studio/sections/quote";
import { AfterHours } from "@/components/studio/sections/after-hours";
import { StudioFooter } from "@/components/studio/sections/studio-footer";
import "./studio.css";
import "./sections.css";

// Alien glyph fonts, kept in the project
const tifinagh = localFont({
  src: "../../fonts/noto-sans-tifinagh-tifinagh-400-normal.woff2",
  weight: "400",
  variable: "--font-tifinagh",
  display: "swap",
});

const cans = localFont({
  src: "../../fonts/noto-sans-canadian-aboriginal-canadian-aboriginal-500-normal.woff2",
  weight: "500",
  variable: "--font-cans",
  display: "swap",
});

export const metadata: Metadata = {
  title: STUDIO_TITLE,
  description: STUDIO_DESCRIPTION,
  alternates: { canonical: "/studio" },
  openGraph: {
    title: STUDIO_TITLE,
    description: STUDIO_DESCRIPTION,
    url: "/studio",
    images: ["/opengraph-image.jpg"],
  },
  twitter: { title: STUDIO_TITLE, description: STUDIO_DESCRIPTION },
};

// The FAQ answers, readable by Google
const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Studio() {
  return (
    <div className={`sx ${tifinagh.variable} ${cans.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(FAQ_LD) }} />
      <StudioHero />
      <main className="sx-sections">
        <Services />
        <Cases />
        <Process />
        <Tools />
        <Testimonials />
        <Faq />
        <Quote />
        <AfterHours />
      </main>
      <StudioFooter />
      <StudioFX />
      <DepthFx />
      <ScrollParticles />
    </div>
  );
}