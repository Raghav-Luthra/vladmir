import FadeInSection from "@/components/FadeInSection";

const educationData = [
  {
    title: "Education",
    items: [
      "MSc Electrical & Computer Engineering — Measurement-Information Systems, FTN, University of Novi Sad (GPA 10.0, graduated first in class)",
      "MSc Electrical & Computer Engineering — ICT, FTN, University of Novi Sad (GPA 8.63, graduated first in class ahead of schedule)",
      "MSc Engineering Management, European University, Belgrade (GPA 10.0)",
      "BSc Engineering Management, European University, Belgrade (GPA 9.5)",
      "BSc Financial Economics, Higher School of Professional Studies, Leposavić",
      "BSc Financial Management & Accounting, Faculty of Economics, University of Novi Sad",
      "Pursuing PhD — EET, Faculty of Technical Sciences, University of Novi Sad",
    ],
  },
  {
    title: "Skills & Technologies",
    items: [
      "Programming: Java, Python, MATLAB, R",
      "Computer Networks & OS Administration",
      "AI, Machine Learning & Deep Learning",
      "IoT, Edge Computing, Cybersecurity",
      "Capital Valuation, Accounting & Auditing",
      "Microsoft Office, Process Mining",
    ],
  },
  {
    title: "Certifications",
    items: [
      "Advanced English — King's School of London, UK",
      "Java Programming — FTNINFORMATIKA, Novi Sad",
      "Software Testing — Levi9, Novi Sad",
      "Computer Network Administration — Smart School, Novi Sad",
      "New Technologies in Agriculture — BioSense Institute, Novi Sad",
      "Business English — OEC, Vienna/Belgrade",
      "Process Mining — Proxima.vision",
    ],
  },
  {
    title: "Languages",
    items: ["Serbian (native)", "English (advanced)", "German", "Chinese"],
  },
];

const TeachingSection = () => (
  <section id="teaching" className="py-16 md:py-20 bg-card">
    <div className="container">
      <FadeInSection>
        <h2 className="text-3xl font-bold mb-10 text-center">Education, Skills &amp; Certifications</h2>
      </FadeInSection>
      <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {educationData.map((block, i) => (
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

export default TeachingSection;
