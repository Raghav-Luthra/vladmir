import FadeInSection from "@/components/FadeInSection";
import { useLanguage } from "@/contexts/LanguageContext";
import professorPortrait from "@/assets/professor-portrait.jpg";

const AboutSection = () => {
  const { t, tArray } = useLanguage();
  const labels = tArray("about.labels");
  const values = tArray("about.values");

  return (
    <section id="about" className="py-16 md:py-20 bg-card">
      <div className="container">
        <FadeInSection>
          <div className="grid md:grid-cols-5 gap-10 items-start">
            <div className="md:col-span-2 flex justify-center">
              <img
                src={professorPortrait}
                alt="Vladimir R. Pejanović — Portrait"
                className="w-56 md:w-64 rounded-md shadow-sm object-cover aspect-[3/4]"
                loading="lazy"
              />
            </div>
            <div className="md:col-span-3">
              <h2 className="text-3xl font-bold mb-4">{t("about.heading")}</h2>
              <p className="text-base leading-relaxed text-foreground/85 mb-6 font-body">
                {t("about.bio")}
              </p>
              <div className="space-y-3">
                {labels.map((label, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:gap-3">
                    <span className="font-semibold text-accent min-w-[180px] font-body text-sm uppercase tracking-wide">
                      {label}
                    </span>
                    <span className="text-foreground/90 font-body">{values[i]}</span>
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
