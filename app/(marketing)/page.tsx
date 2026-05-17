import { Hero } from "@/components/home/Hero";
import { MarqueeStrip } from "@/components/home/MarqueeStrip";
import { ServicePreview } from "@/components/home/ServicePreview";
import { PhilosophyStrip } from "@/components/home/PhilosophyStrip";
import { TechnologyHighlight } from "@/components/home/TechnologyHighlight";
import { TeamStrip } from "@/components/home/TeamStrip";
import { TestimonialMarquee } from "@/components/home/TestimonialMarquee";
import { CtaBand } from "@/components/home/CtaBand";

export const dynamic = "force-static";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <ServicePreview />
      <PhilosophyStrip />
      <TechnologyHighlight />
      <TeamStrip />
      <TestimonialMarquee />
      <CtaBand />
    </>
  );
}
