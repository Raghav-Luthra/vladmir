import FadeInSection from "@/components/FadeInSection";
import professorPortrait from "@/assets/professor-portrait.jpg";

const aboutDetails = [
  { label: "Current Position", value: "IT Engineer, Faculty of Technical Sciences, University of Novi Sad" },
  { label: "Education", value: "MSc Electrical & Computer Engineering (FTN, UNS) · MSc Engineering Management" },
  { label: "Location", value: "Novi Sad, Republic of Serbia" },
  { label: "Research Interests", value: "Smart Agriculture, AI & Machine Learning, IoT, Biomedical Engineering" },
];

const AboutSection = () => (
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
            <h2 className="text-3xl font-bold mb-4">About</h2>
            <p className="text-base leading-relaxed text-foreground/85 mb-6 font-body">
              Economist and engineer with a Master's in Engineering Management, a Master's in Electrical &amp; Computer
              Engineering (ICT) and a Master's in Measurement-Information Systems from the Faculty of Technical Sciences,
              University of Novi Sad. Experienced in financial operations, accounting analysis, market research,
              IT research, artificial intelligence, machine learning, and smart agriculture. Currently employed as an
              IT engineer at the Faculty of Technical Sciences while actively publishing research across IEEE, SCI,
              and international conferences.
            </p>
            <div className="space-y-3">
              {aboutDetails.map((d) => (
                <div key={d.label} className="flex flex-col sm:flex-row sm:gap-3">
                  <span className="font-semibold text-accent min-w-[180px] font-body text-sm uppercase tracking-wide">
                    {d.label}
                  </span>
                  <span className="text-foreground/90 font-body">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeInSection>
    </div>
  </section>
);

export default AboutSection;
