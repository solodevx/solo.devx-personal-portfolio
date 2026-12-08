import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Experience } from "@/components/experience";
import { Certificates } from "@/components/certificates";
import { Breaker } from "@/components/breaker";
import { ToolsStrip } from "@/components/tools-strip";

export default function Home() {
  return (
    <main>
      <Hero />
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