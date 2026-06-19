import { ArchitectureMap } from "@/components/ArchitectureMap";
import { TravelingBrushLines } from "@/components/BrushLines";
import { DiscussionPreview } from "@/components/DiscussionPreview";
import { FieldNotesPreview } from "@/components/FieldNotesPreview";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { IdeaNodeGrid } from "@/components/IdeaNodeGrid";
import { ProblemSection } from "@/components/ProblemSection";
import { ReaderMovement } from "@/components/ReaderMovement";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <SiteHeader />
      <TravelingBrushLines />
      <div className="relative z-10">
        <Hero />
        <ProblemSection />
        <ArchitectureMap />
        <IdeaNodeGrid />
        <ReaderMovement />
        <FieldNotesPreview />
        <DiscussionPreview />
        <Footer />
      </div>
    </main>
  );
}
