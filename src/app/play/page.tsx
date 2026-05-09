import { SnakeGameShell } from "@/components/game/SnakeGameShell";
import { FeatureCards } from "@/components/landing/FeatureCards";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowToPlaySection } from "@/components/landing/HowToPlaySection";

export default function PlayPage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <section className="mx-auto max-w-4xl px-4 pb-8 sm:px-6 lg:pb-16">
        <SnakeGameShell />
      </section>
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="grid gap-10 lg:gap-14">
          <FeatureCards />
          <HowToPlaySection />
        </div>
      </section>
    </main>
  );
}
