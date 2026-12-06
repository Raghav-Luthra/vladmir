import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const WelcomeAnimation = ({ onComplete }: { onComplete: () => void }) => {
  const { t } = useLanguage();
  const [phase, setPhase] = useState<"lines" | "name" | "title" | "fade-out">("lines");

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      onComplete();
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onComplete();
    };
    window.addEventListener("keydown", onKeyDown);

    const t1 = setTimeout(() => setPhase("name"), 350);
    const t2 = setTimeout(() => setPhase("title"), 1250);
    const t3 = setTimeout(() => setPhase("fade-out"), 2450);
    const t4 = setTimeout(() => onComplete(), 3100);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div
      className={`curtain-shell fixed inset-0 z-[9999] flex flex-col items-center justify-center px-6 text-center transition-opacity duration-650 ease-out ${
        phase === "fade-out" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Paper micro-texture & soft spotlight */}
      <div className="absolute inset-0 paper-grain opacity-15 pointer-events-none" />
      <div className="curtain-spotlight absolute inset-0 pointer-events-none" />

      {/* Architectural inset frame */}
      <div
        className={`curtain-frame absolute inset-5 sm:inset-8 border pointer-events-none transition-all duration-1000 ease-out ${
          phase === "lines" ? "opacity-0 scale-[0.98]" : "opacity-100 scale-100"
        }`}
      />

      {/* Skip control */}
      <button
        type="button"
        onClick={onComplete}
        className="curtain-skip absolute top-8 right-8 sm:top-12 sm:right-12 z-20 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors px-2 py-1"
      >
        {t("welcome.skip")} →
      </button>

      {/* Monogram crest & ornament */}
      <div
        className={`relative z-10 flex items-center gap-3 mb-7 transition-all duration-700 ease-out ${
          phase === "lines" ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <span className="curtain-crest-line-l w-10 sm:w-14 h-px" />
        <span className="curtain-crest-badge font-heading text-xs tracking-[0.35em] uppercase border px-3 py-1">
          V · R · P
        </span>
        <span className="curtain-crest-line-r w-10 sm:w-14 h-px" />
      </div>

      {/* Name */}
      <h1
        className={`hero-title relative z-10 font-heading text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight transition-all duration-700 ease-out ${
          phase === "lines"
            ? "opacity-0 translate-y-5"
            : "opacity-100 translate-y-0"
        }`}
      >
        {t("hero.name")}
      </h1>

      {/* Subtitle */}
      <p
        className={`hero-eyebrow relative z-10 mt-4 font-body text-[11px] sm:text-xs md:text-sm tracking-[0.25em] md:tracking-[0.35em] uppercase transition-all duration-700 ease-out ${
          phase === "name" || phase === "lines"
            ? "opacity-0 translate-y-3"
            : "opacity-100 translate-y-0"
        }`}
      >
        {t("welcome.titles")}
      </p>

      {/* Bottom hairline */}
      <div
        className={`hero-divider relative z-10 h-px mt-7 transition-all duration-900 ease-out ${
          phase === "lines" ? "w-0 opacity-0" : "w-44 opacity-100"
        }`}
      />

      {/* Location */}
      <p
        className={`hero-scroll relative z-10 mt-5 font-mono text-[10px] md:text-[11px] tracking-[0.24em] uppercase transition-all duration-700 ease-out delay-150 ${
          phase === "title" || phase === "fade-out"
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2"
        }`}
      >
        {t("welcome.institution")}
      </p>
    </div>
  );
};

export default WelcomeAnimation;
