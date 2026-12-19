import type { Metadata } from "next";
import { Noto_Sans_Canadian_Aboriginal, Noto_Sans_Tifinagh } from "next/font/google";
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

const tifinagh = Noto_Sans_Tifinagh({
  subsets: ["tifinagh"],
  weight: "400",
  variable: "--font-tifinagh",
  display: "swap",
});

const cans = Noto_Sans_Canadian_Aboriginal({
  subsets: ["canadian-aboriginal"],
  weight: "500",
  variable: "--font-cans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Studio — solo.devx",
  description:
    "Websites, web apps, security and AI. Built to last, tested to break, secured to launch.",
  alternates: { canonical: "/studio" },
  openGraph: {
    title: "Studio — solo.devx",
    description:
      "Websites, web apps, security and AI. Built to last, tested to break, secured to launch.",
    url: "/studio",
    images: ["/opengraph-image.jpg"],
  },
};

export default function Studio() {
  return (
    <div className={`sx ${tifinagh.variable} ${cans.variable}`}>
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