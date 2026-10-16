import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { HomeHero } from "@/components/marketing/home-hero";
import { ChoosePathway } from "@/components/marketing/choose-pathway";

export const metadata: Metadata = {
  title: "Frenzone Creator & Agency Platform | Live Streaming & Talent Management",
  description:
    "The official web platform for Frenzone Creators, Agency Partners, Coin Commerce, and Referral Networks. Join top streamers and agencies today.",
};

const pkBattleAssets = [
  "https://frenzone-creator-agency.frenzonelive.chatgpt.site/assets/pk-battle-cover.png",
  "https://frenzone-creator-agency.frenzonelive.chatgpt.site/assets/pk-battle-wolf.png",
  "https://frenzone-creator-agency.frenzonelive.chatgpt.site/assets/pk-battle-motorcycle.png",
  "https://frenzone-creator-agency.frenzonelive.chatgpt.site/assets/pk-gloves.png",
  "https://frenzone-creator-agency.frenzonelive.chatgpt.site/assets/live-gift-lion.png",
];

export default function HomePage() {
  return (
    <div className="pb-4">
      {/* Hero */}
      <HomeHero />

      {/* Choose Your Pathway section */}
      <ChoosePathway />

      {/* PK battles gallery */}
      <section className="py-16">
        <Container>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.04em] text-text-primary mb-8">PK battles, gifts and creator tools.</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {pkBattleAssets.map((src) => (
              <div key={src} className="overflow-hidden rounded-2xl border border-border bg-[#0e1320] aspect-[9/16]">
                <img src={src} alt="Frenzone live experience" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
