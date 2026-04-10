import FadeInSection from "@/components/FadeInSection";
import { useLanguage } from "@/contexts/LanguageContext";

// Publications stay in English (academic citations are not translated)
const ieeePubs = [
  'V. Pejanović and M. Urekar, "Retrofitting Legacy Photo-Sensor Infrastructure for Hybrid Smart Agriculture and Industry 4.0," 2025 12th International Conference on Electrical, Electronic and Computing Engineering (IcETRAN), Čačak, Serbia, 2025, pp. 1–6.',
  'J. Tomić, V. Pejanović, Č. Zoltan and P. Sovilj, "Machine Learning Methods in Measurements of Photovoltaic Power Plants," 2025 12th International Conference on Electrical, Electronic and Computing Engineering (IcETRAN), Čačak, Serbia, 2025, pp. 1–5.',
];

const sciPubs = [
  'Djalovic, I., Riaz, M., Akhtar, K., Bekavac, G., Paunovic, A., Pejanović, V., Zaheer, S., & Prasad, P. V. V. (2022). Yield and Grain Quality of Divergent Maize Cultivars under Inorganic N Fertilizer Regimes and Zn Application. Agronomy, 12(11), 2705.',
  'Radović, G., Subić, J., & Pejanović, V. (2024). Analysis of Implementation of the IPARD II Program in Serbia. Ekonomika Poljoprivrede, 71(3), 1017–1031.',
  'Pejanović, V., & Radaković, M. (2024). Classification of Cognitive Stress as a Psychological Indicator Through Machine Learning. SCIENCE International Journal, 3(1), 139–143. (ERIH PLUS)',
  'Užar, D., Dunđerski, D., & Pejanović, V. (2022). Consumers\' Intention to Buy Cheeses with Geographical Indications: The Case of Serbia. Ekonomika Poljoprivrede, 69(3), 819–832.',
  'Radović, G., Zejak, D., & Pejanović, V. (2023). Agricultural Budget in the Function of Organic Agriculture Development in Serbia and Montenegro. Ekonomika Poljoprivrede, 70(2), 645–659.',
];

const selectedConf = [
  'V. Pejanović, "Smart Agriculture: Approaches to Adaptation," invited lecture, GEA International Scientific Conference, CANU, Podgorica, Montenegro, May 2025.',
  'V. Pejanović and O. Ergunova, "Smart Solutions for Climate Challenges — Application of Machine Learning in Agriculture," CESGED 2025, Novi Sad, pp. 403–409.',
  'V. Pejanović, N. Petrović, S. Kasapović, I. Tomić, and P. Sovilj, "Metrology and Measurement-Information Systems in Smart Agriculture with AI," Metrology Congress, Palić, Subotica, 2024.',
  'V. Pejanović, "Application of Machine Learning in Network Traffic Optimization," IV International Conference on Digitalization and Cybersecurity, Omsk, Russia, Oct. 2024.',
  'V. Pejanović, B. Stanojević, and G. Radović, "New Technologies in Agriculture and Smart Villages," Sustainable Agriculture and Rural Development IV, Belgrade, 2024.',
  'V. Pejanović (2023). Energy Efficiency of Smart Cities and Villages as the Basis of Sustainable Development. International Scientific Conference CESGED, Novi Sad, April 2023.',
  'V. Pejanović (2023). IT Trends — Knowledge-Based Development. XXX Scientific Conference "Technology, Culture and Development", Tivat and Podgorica, Montenegro.',
];

const PublicationsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="publications" className="py-16 md:py-20 bg-card">
      <div className="container">
        <FadeInSection>
          <h2 className="text-3xl font-bold mb-10 text-center">{t("publications.heading")}</h2>
        </FadeInSection>

        <div className="max-w-3xl mx-auto space-y-10">
          <FadeInSection delay={0.05}>
            <h3 className="text-xl font-bold font-heading mb-4">{t("publications.ieeeTitle")}</h3>
            <ol className="list-decimal list-inside space-y-3">
              {ieeePubs.map((p, i) => (
                <li key={i} className="text-sm leading-relaxed text-foreground/90 font-body">{p}</li>
              ))}
            </ol>
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <h3 className="text-xl font-bold font-heading mb-4">{t("publications.sciTitle")}</h3>
            <ol className="list-decimal list-inside space-y-3">
              {sciPubs.map((p, i) => (
                <li key={i} className="text-sm leading-relaxed text-foreground/90 font-body">{p}</li>
              ))}
            </ol>
          </FadeInSection>

          <FadeInSection delay={0.15}>
            <h3 className="text-xl font-bold font-heading mb-4">{t("publications.confTitle")}</h3>
            <ol className="list-decimal list-inside space-y-3">
              {selectedConf.map((p, i) => (
                <li key={i} className="text-sm leading-relaxed text-foreground/90 font-body">{p}</li>
              ))}
            </ol>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection;
