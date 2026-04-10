import FadeInSection from "@/components/FadeInSection";
import { useLanguage } from "@/contexts/LanguageContext";

const ExperienceSection = () => {
  const { t, lang } = useLanguage();
  const roles: any[] = ((() => {
    // Access nested translation data
    const { translations } = require("@/i18n/translations");
    return translations[lang]?.experience?.roles ?? translations.en.experience.roles;
  })());

  return (
    <section id="experience" className="py-16 md:py-20">
      <div className="container">
        <FadeInSection>
          <h2 className="text-3xl font-bold mb-10 text-center">{t("experience.heading")}</h2>
        </FadeInSection>
        <div className="max-w-3xl mx-auto space-y-0">
          {roles.map((exp: any, i: number) => (
            <FadeInSection key={i} delay={i * 0.08}>
              <div className="relative pl-8 pb-10 border-l-2 border-border last:pb-0">
                <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-primary" />
                <h3 className="text-xl font-bold font-heading">{exp.role}</h3>
                <p className="text-sm text-accent font-body font-semibold">{exp.department}</p>
                <p className="text-sm text-muted-foreground font-body mb-2">
                  {exp.institution} &nbsp;|&nbsp; {exp.period}
                </p>
                <ul className="list-disc list-inside space-y-1 text-foreground/85 font-body text-sm">
                  {exp.details.map((d: string, j: number) => (
                    <li key={j}>{d}</li>
                  ))}
                </ul>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
