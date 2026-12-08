import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Experience } from "@/components/experience";
import { Certificates } from "@/components/certificates";
import { Breaker } from "@/components/breaker";
import { ToolsStrip } from "@/components/tools-strip";
import { Loader } from "@/components/loader";
import { About } from "@/components/about";
import { ScrollRail } from "@/components/scroll-rail";

export default function Home() {
  return (
    <main>
      <Loader />
      <ScrollRail />
      <Hero />
      <About />
      <Work />
      <div className="band">
        <Experience />
        <Certificates />
      </div>
      <Breaker />
      <ToolsStrip />
    </main>
  );
}