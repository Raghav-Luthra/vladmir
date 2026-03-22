import { Button } from "@/components/ui/button";
import FadeInSection from "@/components/FadeInSection";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    />
    <div className="absolute inset-0 bg-[#3a2718]/60" />
    <div className="container relative z-10 text-center">
      <FadeInSection>
        <h1 className="text-6xl md:text-8xl font-bold mb-5 tracking-tight text-[hsl(var(--background))]">
          Dr. Arunprasath
        </h1>
        <p className="text-sm md:text-base font-body font-medium tracking-[0.35em] uppercase text-[hsl(var(--background))]/80 mb-10">
          Professor &nbsp;•&nbsp; Researcher &nbsp;•&nbsp; Academic Mentor
        </p>
        <Button
          size="lg"
          variant="outline"
          className="border-[hsl(var(--background))]/50 text-[hsl(var(--background))] bg-transparent hover:bg-[hsl(var(--background))]/10 tracking-widest uppercase text-xs px-10 py-6 rounded-none"
          asChild
        >
          <a href="#publications">View Publications</a>
        </Button>
      </FadeInSection>
    </div>
    <a
      href="#about"
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-[hsl(var(--background))]/60 animate-bounce"
      aria-label="Scroll down"
    >
      <ChevronDown size={28} />
    </a>
  </section>
);

export default HeroSection;
