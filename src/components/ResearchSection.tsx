import FadeInSection from "@/components/FadeInSection";

const researchAreas = [
  {
    title: "Primary Research Areas",
    items: [
      "Smart & Precision Agriculture",
      "Artificial Intelligence & Machine Learning",
      "IoT and Industry 4.0",
      "Biomedical Engineering & BCI Systems",
      "Computer Networks & Cybersecurity",
    ],
  },
  {
    title: "Current Focus",
    items: [
      "Retrofitting legacy sensor infrastructure for smart agriculture",
      "Machine learning for photovoltaic power plant measurements",
      "Cognitive stress prediction using support vector machines",
      "Measurement-information systems in agriculture with AI",
    ],
  },
  {
    title: "International Projects",
    items: [
      "KALCEA — Knowledge Triangle for a Low Carbon Economy (Erasmus+ CBHE, 2020–2023)",
      "Research stays in Athens, Greece as part of KALCEA project",
      "International collaborations with Omsk (Russia), Podgorica (Montenegro)",
    ],
  },
  {
    title: "Registered Patents",
    items: [
      "MS Word Add-in for Latin-Cyrillic conversion (Serbian) — IP Office Reg. #9478",
      "MS Excel Add-in for Latin-Cyrillic conversion (Serbian) — IP Office Reg. #9479",
    ],
  },
];

const ResearchSection = () => (
  <section id="research" className="py-16 md:py-20">
    <div className="container">
      <FadeInSection>
        <h2 className="text-3xl font-bold mb-10 text-center">Research &amp; Innovation</h2>
      </FadeInSection>
      <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {researchAreas.map((area, i) => (
          <FadeInSection key={i} delay={i * 0.06}>
            <div className="bg-card rounded-md p-6 h-full">
              <h3 className="text-lg font-bold font-heading mb-3">{area.title}</h3>
              <ul className="space-y-1.5">
                {area.items.map((item, j) => (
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

export default ResearchSection;
