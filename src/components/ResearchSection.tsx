import FadeInSection from "@/components/FadeInSection";

const researchAreas = [
  {
    title: "Primary Research Areas",
    items: ["Medical Image Processing", "Deep Learning & Neural Networks", "Pattern Recognition", "Computer-Aided Diagnosis"],
  },
  {
    title: "Current Projects",
    items: [
      "AI-Driven Early Detection of Retinal Diseases",
      "Federated Learning for Privacy-Preserving Healthcare Analytics",
      "Explainable AI for Clinical Decision Support Systems",
    ],
  },
  {
    title: "Collaborative Work",
    items: [
      "Joint research with AIIMS on automated pathology screening",
      "Industry partnership with medical imaging startups",
    ],
  },
  {
    title: "Grants & Funding",
    items: [
      "DST-SERB Early Career Research Award (2019)",
      "CSIR Sponsored Research Project on Image Analysis (2021)",
      "UGC Major Research Project Grant (2023)",
    ],
  },
];

const ResearchSection = () => (
  <section id="research" className="py-16 md:py-20">
    <div className="container">
      <FadeInSection>
        <h2 className="text-3xl font-bold mb-10 text-center">Research Interests &amp; Projects</h2>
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
