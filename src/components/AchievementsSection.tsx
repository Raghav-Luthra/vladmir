import FadeInSection from "@/components/FadeInSection";
import { useLanguage } from "@/contexts/LanguageContext";

const AchievementsSection = () => {
  const { t, tArray } = useLanguage();
  const items = tArray("achievements.items");
  const affiliations = tArray("achievements.affiliations");

  return (
    <section id="achievements" className="py-16 md:py-20">
      <div className="container max-w-3xl">
        <FadeInSection>
          <h2 className="text-3xl font-bold mb-8 text-center">{t("achievements.heading")}</h2>
          <div className="space-y-3 mb-14">
            {items.map((a, i) => (
              <div key={i} className="bg-card rounded-md px-5 py-3 text-sm text-foreground/90 font-body">
                {a}
              </div>
            ))}
          </div>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <h2 className="text-3xl font-bold mb-8 text-center">{t("achievements.affiliationsHeading")}</h2>
          <div className="space-y-2">
            {affiliations.map((a, i) => (
              <div key={i} className="flex gap-2 text-sm text-foreground/85 font-body">
                <span className="text-primary">—</span>
                <span>{a}</span>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default AchievementsSection;
