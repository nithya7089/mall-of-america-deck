"use client";

import { DeckNav } from "@/components/deck/DeckNav";
import { useActiveSection } from "@/components/deck/useActiveSection";
import { ActionSection } from "@/components/sections/ActionSection";
import { AttractionsSection } from "@/components/sections/AttractionsSection";
import { DiningSection } from "@/components/sections/DiningSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LuxurySection } from "@/components/sections/LuxurySection";
import { RetailSection } from "@/components/sections/RetailSection";
import { WhySection } from "@/components/sections/WhySection";

export function DeckClient() {
  const { activeSection, navigateTo } = useActiveSection();

  return (
    <div className="bg-zinc-950">
      <DeckNav activeSection={activeSection} onNavigate={navigateTo} />
      <main className="snap-y snap-mandatory scroll-smooth">
        <HeroSection onExplore={() => navigateTo("why")} />
        <WhySection />
        <RetailSection />
        <LuxurySection />
        <DiningSection />
        <AttractionsSection />
        <EventsSection />
        <ActionSection />
      </main>
    </div>
  );
}
