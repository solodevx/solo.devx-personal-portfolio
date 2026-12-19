import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Experience } from "@/components/experience";
import { Certificates } from "@/components/certificates";
import { Breaker } from "@/components/breaker";
import { ToolsStrip } from "@/components/tools-strip";
import { Loader } from "@/components/loader";
import { About } from "@/components/about";
import { ScrollRail } from "@/components/scroll-rail";
import { Contact } from "@/components/contact";
import { LatestNotes } from "@/components/latest-notes";
import { RevealSections } from "@/components/reveal-sections";

export default function Home() {
  return (
    <main>
      <Loader />
      <ScrollRail />
      <RevealSections />
      <Hero />
      <About />
      <Work />
      <div className="band">
        <Experience />
        <Certificates />
      </div>
      <Breaker />
      <ToolsStrip />
      <LatestNotes />
      <Contact />
    </main>
  );
}