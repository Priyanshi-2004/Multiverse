import { createFileRoute } from "@tanstack/react-router";
import { StarField } from "@/components/StarField";
import { CursorGlow } from "@/components/CursorGlow";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { VersesGrid } from "@/components/VersesGrid";
import { ProjectsSection } from "@/components/ProjectsSection";
import { DashboardPreview } from "@/components/DashboardPreview";
import { UniverseMap } from "@/components/UniverseMap";
import { Stats } from "@/components/Stats";
import { AIFeatures } from "@/components/AIFeatures";
import { TeamShowcase } from "@/components/TeamShowcase";
import { TechMarquee } from "@/components/TechMarquee";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Multiverse — Infinite Intelligence Worlds" },
      {
        name: "description",
        content:
          "Multiverse is a futuristic AI analytics ecosystem where students explore twelve intelligence worlds — DataVerse, EcoVerse, CyberVerse and more.",
      },
      { property: "og:title", content: "Multiverse — Infinite Intelligence Worlds" },
      { property: "og:description", content: "A cosmic AI analytics platform with twelve Verses, three project tiers, and immersive futuristic dashboards." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <StarField />
      <CursorGlow />
      <Navbar />
      <Hero />
      <VersesGrid />
      {/* <ProjectsSection /> */}
      <DashboardPreview />
      <UniverseMap />
      {/* <Stats /> */}
      <AIFeatures />
      <TeamShowcase />
      <TechMarquee />
      <Footer />
    </main>
  );
}
