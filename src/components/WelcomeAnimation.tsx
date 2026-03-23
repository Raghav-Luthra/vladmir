import { useState, useEffect } from "react";

const WelcomeAnimation = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState<"lines" | "name" | "title" | "fade-out">("lines");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("name"), 600);
    const t2 = setTimeout(() => setPhase("title"), 2000);
    const t3 = setTimeout(() => setPhase("fade-out"), 3800);
    const t4 = setTimeout(() => onComplete(), 4600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[hsl(25,37%,20%)] transition-opacity duration-700 ${
        phase === "fade-out" ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Decorative lines */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className={`absolute w-px bg-[hsl(28,42%,63%)]/30 transition-all duration-1000 ease-out ${
            phase === "lines" ? "h-0" : "h-[60vh]"
          }`}
          style={{ left: "30%" }}
        />
        <div
          className={`absolute w-px bg-[hsl(28,42%,63%)]/20 transition-all duration-1000 ease-out delay-200 ${
            phase === "lines" ? "h-0" : "h-[40vh]"
          }`}
          style={{ left: "70%" }}
        />
      </div>

      {/* Top ornament line */}
      <div
        className={`h-px bg-gradient-to-r from-transparent via-[hsl(28,42%,63%)] to-transparent mb-8 transition-all duration-1000 ease-out ${
          phase === "lines" ? "w-0 opacity-0" : "w-40 opacity-100"
        }`}
      />

      {/* Name */}
      <h1
        className={`font-heading text-4xl md:text-6xl font-bold text-[hsl(36,41%,93%)] tracking-tight transition-all duration-700 ease-out ${
          phase === "lines"
            ? "opacity-0 translate-y-6"
            : "opacity-100 translate-y-0"
        }`}
      >
        Vladimir R. Pejanović
      </h1>

      {/* Subtitle */}
      <p
        className={`mt-4 font-body text-xs md:text-sm tracking-[0.4em] uppercase text-[hsl(28,42%,63%)] transition-all duration-700 ease-out ${
          phase === "name" || phase === "lines"
            ? "opacity-0 translate-y-4"
            : "opacity-100 translate-y-0"
        }`}
      >
        IT Expert &nbsp;·&nbsp; Economist &nbsp;·&nbsp; Researcher
      </p>

      {/* Bottom ornament line */}
      <div
        className={`h-px bg-gradient-to-r from-transparent via-[hsl(28,42%,63%)] to-transparent mt-8 transition-all duration-1000 ease-out ${
          phase === "lines" ? "w-0 opacity-0" : "w-40 opacity-100"
        }`}
      />

      {/* Location */}
      <p
        className={`mt-6 font-body text-[10px] md:text-xs tracking-[0.3em] uppercase text-[hsl(36,41%,93%)]/40 transition-all duration-700 ease-out delay-300 ${
          phase === "title" || phase === "fade-out"
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-3"
        }`}
      >
        Faculty of Technical Sciences &nbsp;·&nbsp; University of Novi Sad
      </p>
    </div>
  );
};

export default WelcomeAnimation;
