import FadeInSection from "@/components/FadeInSection";

const experiences = [
  {
    role: "IT Engineer",
    department: "IT Sector",
    institution: "Faculty of Technical Sciences, University of Novi Sad",
    period: "Oct 2020 – Present",
    details: [
      "IT administration and infrastructure support for the faculty",
      "Active researcher publishing in IEEE, SCI, and international conferences",
      "Member of international project KALCEA (Knowledge Triangle for a Low Carbon Economy)",
    ],
  },
  {
    role: "Researcher & Scientific Author",
    department: "Multiple Disciplines",
    institution: "Independent / University of Novi Sad",
    period: "Oct 2020 – Present",
    details: [
      "Published IEEE Xplore papers on smart agriculture and machine learning",
      "Published in SCI-listed journals (Agronomy, Ekonomika Poljoprivrede)",
      "Presented at 30+ international conferences across Serbia, Montenegro, Russia, and Greece",
      "Peer reviewer for Acta IMEKO, IcETRAN, and Ministry of Science project proposals",
    ],
  },
  {
    role: "Management Consultant (Freelancer)",
    department: "Management & Business",
    institution: "Freelancer, Novi Sad",
    period: "Jan 2018 – 2020",
    details: [
      "Business management consulting and advisory services",
    ],
  },
  {
    role: "Accounting & Auditing Specialist",
    department: "Finance & Accounting",
    institution: "Freelancer, Novi Sad",
    period: "Dec 2012 – 2018",
    details: [
      "Accounting, auditing, and financial analysis services",
    ],
  },
  {
    role: "Finance Specialist",
    department: "Finance",
    institution: "\"Finodit\" Belgrade & \"Konsultant\" Novi Sad",
    period: "2008 – 2012",
    details: [
      "Financial operations, capital valuation, and market analysis",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="py-16 md:py-20">
    <div className="container">
      <FadeInSection>
        <h2 className="text-3xl font-bold mb-10 text-center">Professional Experience</h2>
      </FadeInSection>
      <div className="max-w-3xl mx-auto space-y-0">
        {experiences.map((exp, i) => (
          <FadeInSection key={i} delay={i * 0.08}>
            <div className="relative pl-8 pb-10 border-l-2 border-border last:pb-0">
              <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-primary" />
              <h3 className="text-xl font-bold font-heading">{exp.role}</h3>
              <p className="text-sm text-accent font-body font-semibold">{exp.department}</p>
              <p className="text-sm text-muted-foreground font-body mb-2">
                {exp.institution} &nbsp;|&nbsp; {exp.period}
              </p>
              <ul className="list-disc list-inside space-y-1 text-foreground/85 font-body text-sm">
                {exp.details.map((d, j) => (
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

export default ExperienceSection;
