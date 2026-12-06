import FadeInSection from "@/components/FadeInSection";
import { useLanguage } from "@/contexts/LanguageContext";

const TeachingSection = () => {
  const { t, tData } = useLanguage();
  const blocks = tData("teaching.blocks") as Array<{ title: string; items: string[] }>;

  return (
    <section id="teaching" className="py-20 md:py-28 bg-card/55 border-y border-border/70">
      <div className="container">
        <FadeInSection>
          <div className="text-center mb-14">
            <div className="mb-3">
              <span className="section-kicker">{t("teaching.kicker")}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold">{t("teaching.heading")}</h2>
          </div>
        </FadeInSection>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {blocks.map((block, i) => {
            const isLanguagesBlock = i === 4;
            return (
              <FadeInSection key={i} delay={Math.min(i * 0.05, 0.25)}>
                <div className="folio-paper-surface rounded-md p-6 sm:p-7 h-full">
                  <div className="flex items-center justify-between border-b border-border/75 pb-3 mb-4">
                    <h3 className="text-xl font-semibold font-heading text-heading">{block.title}</h3>
                    <span className="font-mono text-[11px] text-primary/90">
                      0{i + 1}
                    </span>
                  </div>

                  {isLanguagesBlock ? (
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {block.items.map((item, j) => (
                        <span
                          key={j}
                          className="inline-flex items-center px-3 py-1.5 rounded-sm bg-card/75 border border-border text-sm font-body text-foreground/90"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-2.5">
                      {block.items.map((item, j) => (
                        <li key={j} className="text-sm text-foreground/85 font-body leading-relaxed flex gap-2.5">
                          <span className="text-primary mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/75 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TeachingSection;
