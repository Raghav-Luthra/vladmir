import FadeInSection from "@/components/FadeInSection";
import { useLanguage } from "@/contexts/LanguageContext";

const AchievementsSection = () => {
  const { t, tArray } = useLanguage();
  const items = tArray("achievements.items");
  const committees = tArray("achievements.committees");
  const reviews = tArray("achievements.reviews");
  const affiliations = tArray("achievements.affiliations");

  return (
    <section id="achievements" className="py-20 md:py-28 bg-background">
      <div className="container max-w-5xl">
        <FadeInSection>
          <div className="text-center mb-12">
            <div className="mb-3">
              <span className="section-kicker">{t("achievements.kicker")}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold">{t("achievements.heading")}</h2>
          </div>

          <div className="space-y-3 mb-20 max-w-4xl mx-auto">
            {items.map((a, i) => (
              <div
                key={i}
                className="folio-paper-surface rounded-md px-5 py-4 border-l-2 border-l-primary/75 hover:border-l-accent flex items-start gap-4"
              >
                <span className="font-mono text-xs text-primary/90 pt-0.5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm sm:text-[15px] leading-relaxed text-foreground/90 font-body">
                  {a}
                </p>
              </div>
            ))}
          </div>
        </FadeInSection>

        {(committees.length > 0 || reviews.length > 0) && (
          <FadeInSection delay={0.08}>
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold">{t("achievements.serviceHeading")}</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6 mb-20">
              {committees.length > 0 && (
                <div className="folio-tinted-card rounded-md p-6 sm:p-7 h-full">
                  <h3 className="text-xl font-semibold font-heading pb-3 mb-4 border-b border-border/80">
                    {t("achievements.committeesHeading")}
                  </h3>
                  <ul className="space-y-3">
                    {committees.map((c, i) => (
                      <li key={i} className="text-sm leading-relaxed text-foreground/85 font-body flex gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent/75 shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {reviews.length > 0 && (
                <div className="folio-tinted-card rounded-md p-6 sm:p-7 h-full">
                  <h3 className="text-xl font-semibold font-heading pb-3 mb-4 border-b border-border/80">
                    {t("achievements.reviewsHeading")}
                  </h3>
                  <ul className="space-y-3">
                    {reviews.map((r, i) => (
                      <li key={i} className="text-sm leading-relaxed text-foreground/85 font-body flex gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent/75 shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </FadeInSection>
        )}

        <FadeInSection delay={0.12}>
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold">{t("achievements.affiliationsHeading")}</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3.5 max-w-4xl mx-auto">
            {affiliations.map((a, i) => (
              <div
                key={i}
                className="folio-paper-surface rounded-md px-4 py-3.5 flex items-start gap-3 text-sm text-foreground/90 font-body"
              >
                <span className="font-mono text-primary text-xs pt-0.5 shrink-0">—</span>
                <span className="leading-relaxed">{a}</span>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default AchievementsSection;
