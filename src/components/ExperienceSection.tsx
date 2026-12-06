import FadeInSection from "@/components/FadeInSection";
import { useLanguage } from "@/contexts/LanguageContext";

const ExperienceSection = () => {
  const { t, tData } = useLanguage();
  const roles = tData("experience.roles") as Array<{
    role: string;
    department: string;
    institution: string;
    period: string;
    details: string[];
  }>;

  return (
    <section id="experience" className="py-20 md:py-28 bg-background">
      <div className="container">
        <FadeInSection>
          <div className="text-center mb-14">
            <div className="mb-3">
              <span className="section-kicker">{t("experience.kicker")}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold">{t("experience.heading")}</h2>
          </div>
        </FadeInSection>

        <div className="max-w-4xl mx-auto relative">
          {/* Continuous editorial rule on desktop */}
          <div className="hidden md:block absolute left-[33.3333%] rtl:left-auto rtl:right-[33.3333%] top-2 bottom-2 w-px bg-border/90" />

          <div className="space-y-8">
            {roles.map((exp, i) => (
              <FadeInSection key={i} delay={Math.min(i * 0.06, 0.3)}>
                <div className="group relative md:grid md:grid-cols-12 md:gap-10 items-start">
                  {/* Left metadata column */}
                  <div className="md:col-span-4 md:text-right rtl:md:text-left md:pr-6 rtl:md:pr-0 rtl:md:pl-6 mb-3 md:mb-0 pt-1">
                    <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-accent bg-card/85 border border-border px-2.5 py-1 rounded-sm mb-2">
                      {exp.period}
                    </span>
                    <p className="text-xs font-body text-muted-foreground leading-relaxed">
                      {exp.institution}
                    </p>
                  </div>

                  {/* Timeline node */}
                  <div className="hidden md:flex absolute left-[33.3333%] rtl:left-auto rtl:right-[33.3333%] top-2.5 -translate-x-1/2 rtl:translate-x-1/2 items-center justify-center w-3 h-3 rotate-45 border border-accent bg-background transition-all duration-300 group-hover:bg-accent group-hover:scale-125" />

                  {/* Right content card */}
                  <div className="md:col-span-8 md:pl-4 rtl:md:pl-0 rtl:md:pr-4">
                    <div className="folio-paper-surface rounded-md p-6">
                      <h3 className="text-xl sm:text-2xl font-semibold font-heading text-heading leading-snug">
                        {exp.role}
                      </h3>
                      <p className="text-xs font-mono uppercase tracking-wider text-accent/90 mt-1 mb-4">
                        {exp.department}
                      </p>
                      <ul className="space-y-2 text-foreground/85 font-body text-sm leading-relaxed">
                        {exp.details.map((d, j) => (
                          <li key={j} className="flex gap-2.5">
                            <span className="text-primary mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
