import { ChevronDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const { t, tArray } = useLanguage();
  const stats = tArray("hero.stats");

  return (
    <section className="hero-section relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden py-20">
      {/* Ambient architectural background */}
      <div
        className="hero-bg-photo absolute inset-0 bg-cover bg-center animate-hero-pan"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="hero-scrim absolute inset-0" />
      <div className="absolute inset-0 paper-grain opacity-15 pointer-events-none" />

      {/* Subtle architectural inset frame */}
      <div className="hero-frame hidden md:block absolute inset-6 border pointer-events-none" />

      <div className="container relative z-10 text-center my-auto">
        <p className="hero-eyebrow animate-rise-in font-mono text-[11px] sm:text-xs tracking-[0.28em] uppercase mb-5">
          {t("hero.eyebrow")}
        </p>

        <h1 className="hero-title animate-rise-in-delay-1 font-heading text-5xl sm:text-6xl md:text-8xl font-semibold tracking-tight leading-[1.03]">
          {t("hero.name")}
        </h1>

        <div className="hero-divider animate-rise-in-delay-2 w-24 h-px mx-auto my-6" />

        <p className="hero-subtitle animate-rise-in-delay-2 text-xs sm:text-sm md:text-base font-body font-normal tracking-[0.22em] md:tracking-[0.3em] uppercase mb-10 max-w-3xl mx-auto">
          {t("hero.subtitle")}
        </p>

        <div className="animate-rise-in-delay-3 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#publications"
            className="hero-cta-btn hero-cta-primary"
          >
            <span>{t("hero.cta")}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </a>
          <a
            href="#about"
            className="hero-cta-btn hero-cta-secondary"
          >
            {t("hero.secondaryCta")}
          </a>
        </div>

        {stats.length > 0 && (
          <div className="hero-stats-divider animate-rise-in-delay-3 mt-14 pt-8 border-t max-w-4xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="text-center px-2">
                  <span className="hero-stat block font-mono text-[11px] sm:text-xs tracking-wider uppercase">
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
        className="hero-scroll absolute bottom-6 left-1/2 z-10 transition-colors animate-scroll-cue"
        aria-label="Scroll down"
      >
        <ChevronDown size={24} />
      </a>
    </section>
  );
};

export default HeroSection;
