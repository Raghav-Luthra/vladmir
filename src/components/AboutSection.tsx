import FadeInSection from "@/components/FadeInSection";
import { useLanguage } from "@/contexts/LanguageContext";
import professorPortrait from "@/assets/professor-portrait.jpg";

const AboutSection = () => {
  const { t, tArray } = useLanguage();
  const labels = tArray("about.labels");
  const values = tArray("about.values");

  return (
    <section id="about" className="relative py-20 md:py-28 bg-card/55 border-b border-border/70">
      <div className="container">
        <FadeInSection>
          <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="md:col-span-5 lg:col-span-4 flex flex-col items-center md:items-start">
              <div className="group relative w-64 sm:w-72">
                {/* Offset archival frame */}
                <div className="absolute -bottom-3 -right-3 rtl:right-auto rtl:-left-3 inset-0 border border-primary/45 pointer-events-none transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1" />
                <div className="relative overflow-hidden border border-border bg-surface shadow-[0_14px_34px_-16px_rgba(43,29,19,0.28)]">
                  <img
                    src={professorPortrait}
                    alt="Vladimir R. Pejanović — Portrait"
                    className="w-full object-cover aspect-[3/4] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="mt-6 pt-3 border-t border-border/80 w-64 sm:w-72 text-center md:text-left rtl:md:text-right">
                <p className="font-heading text-lg font-semibold text-heading">
                  {t("hero.name")}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground mt-0.5">
                  {t("hero.eyebrow")}
                </p>
              </div>
            </div>

            <div className="md:col-span-7 lg:col-span-8">
              <div className="mb-3">
                <span className="section-kicker">{t("about.kicker")}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold mb-6">{t("about.heading")}</h2>

              <p className="text-[17px] leading-[1.78] text-foreground/90 mb-8 font-body">
                {t("about.bio")}
              </p>

              <div className="border-t border-border/90">
                {labels.map((label, i) => (
                  <div
                    key={i}
                    className="py-3.5 border-b border-border/65 flex flex-col sm:flex-row sm:items-baseline sm:gap-6 transition-colors hover:bg-background/40 px-2 -mx-2 rounded-sm"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent sm:w-[175px] sm:shrink-0 mb-1 sm:mb-0">
                      {label}
                    </span>
                    <span className="text-[15px] leading-relaxed text-foreground/90 font-body">
                      {values[i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default AboutSection;
