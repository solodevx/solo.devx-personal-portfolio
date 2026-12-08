import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Experience } from "@/components/experience";
import { Certificates } from "@/components/certificates";
import { Breaker } from "@/components/breaker";
import { ToolsStrip } from "@/components/tools-strip";
import { Loader } from "@/components/loader";

export default function Home() {
  return (
    <main>
      <Loader />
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