import FadeInSection from "@/components/FadeInSection";
import { useLanguage } from "@/contexts/LanguageContext";

const TeachingSection = () => {
  const { t, tData } = useLanguage();
  const blocks = tData("teaching.blocks") as Array<{ title: string; items: string[] }>;

  return (
    <section id="teaching" className="py-16 md:py-20 bg-card">
      <div className="container">
        <FadeInSection>
          <h2 className="text-3xl font-bold mb-10 text-center">{t("teaching.heading")}</h2>
        </FadeInSection>
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {blocks.map((block, i) => (
            <FadeInSection key={i} delay={i * 0.06}>
              <div className="bg-background rounded-md p-6 h-full">
                <h3 className="text-lg font-bold font-heading mb-3">{block.title}</h3>
                <ul className="space-y-1.5">
                  {block.items.map((item, j) => (
                    <li key={j} className="text-sm text-foreground/85 font-body flex gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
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

export default TeachingSection;
