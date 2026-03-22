import FadeInSection from "@/components/FadeInSection";
import professorPortrait from "@/assets/professor-portrait.jpg";

const aboutDetails = [
  { label: "Current Position", value: "Professor, Department of Computer Science & Engineering" },
  { label: "Institution", value: "National Institute of Technology" },
  { label: "Experience", value: "15+ Years in Academia & Research" },
  { label: "Research Interests", value: "Machine Learning, Image Processing, Pattern Recognition" },
];

const AboutSection = () => (
  <section id="about" className="py-16 md:py-20 bg-card">
    <div className="container">
      <FadeInSection>
        <div className="grid md:grid-cols-5 gap-10 items-start">
          <div className="md:col-span-2 flex justify-center">
            <img
              src={professorPortrait}
              alt="Dr. Arunprasath — Academic Portrait"
              className="w-56 md:w-64 rounded-md shadow-sm object-cover aspect-[3/4]"
              loading="lazy"
            />
          </div>
          <div className="md:col-span-3">
            <h2 className="text-3xl font-bold mb-4">About</h2>
            <p className="text-base leading-relaxed text-foreground/85 mb-6 font-body">
              Dr. Arunprasath is an experienced academic professional specializing in Computer Science &amp; Engineering.
              With a strong commitment to research excellence and student mentorship, his academic contributions
              focus on machine learning, medical image processing, and computational intelligence. He has published
              extensively in reputed international journals and conferences.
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
