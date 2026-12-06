import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const { t, tArray } = useLanguage();
  const stats = tArray("hero.stats");

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden bg-[#1F140D] py-20">
      {/* Ambient architectural background */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-hero-pan"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(28, 18, 11, 0.72) 0%, rgba(36, 23, 14, 0.62) 48%, rgba(22, 14, 9, 0.88) 100%)",
        }}
      />
      <div className="absolute inset-0 paper-grain opacity-15 pointer-events-none" />

      {/* Subtle architectural inset frame */}
      <div className="hidden md:block absolute inset-6 border border-[#F7F3EC]/15 pointer-events-none" />

      <div className="container relative z-10 text-center my-auto">
        <p className="animate-rise-in font-mono text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#D8B48A] mb-5">
          {t("hero.eyebrow")}
        </p>

        <h1 className="animate-rise-in-delay-1 font-heading text-5xl sm:text-6xl md:text-8xl font-semibold tracking-tight text-[#FAF6EE] leading-[1.03]">
          {t("hero.name")}
        </h1>

        <div className="animate-rise-in-delay-2 w-24 h-px bg-gradient-to-r from-transparent via-[#C99B68]/80 to-transparent mx-auto my-6" />

        <p className="animate-rise-in-delay-2 text-xs sm:text-sm md:text-base font-body font-normal tracking-[0.22em] md:tracking-[0.3em] uppercase text-[#FAF6EE]/85 mb-10 max-w-3xl mx-auto">
          {t("hero.subtitle")}
        </p>

        <div className="animate-rise-in-delay-3 flex flex-wrap items-center justify-center gap-4">
          <Button
            size="lg"
            variant="outline"
            className="border-[#D8B48A]/65 text-[#FAF6EE] bg-[#C99B68]/15 hover:bg-[#C99B68]/30 hover:border-[#D8B48A] hover:text-[#FAF6EE] tracking-[0.2em] uppercase text-xs px-8 py-6 rounded-none transition-all duration-300"
            asChild
          >
            <a href="#publications" className="inline-flex items-center gap-2.5">
              <span>{t("hero.cta")}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="text-[#FAF6EE]/80 hover:text-[#FAF6EE] hover:bg-[#FAF6EE]/10 border border-[#FAF6EE]/20 tracking-[0.2em] uppercase text-xs px-8 py-6 rounded-none transition-all duration-300"
            asChild
          >
            <a href="#about">{t("hero.secondaryCta")}</a>
          </Button>
        </div>

        {stats.length > 0 && (
          <div className="animate-rise-in-delay-3 mt-14 pt-8 border-t border-[#FAF6EE]/15 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="text-center px-2">
                  <span className="block font-mono text-[11px] sm:text-xs tracking-wider uppercase text-[#E6CFAF]/90">
                    {stat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 text-[#FAF6EE]/60 hover:text-[#D8B48A] transition-colors animate-scroll-cue"
        aria-label="Scroll down"
      >
        <ChevronDown size={24} />
      </a>
    </section>
  );
};

export default HeroSection;
