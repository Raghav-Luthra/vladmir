import FadeInSection from "@/components/FadeInSection";

const experiences = [
  {
    role: "Professor",
    department: "Department of Computer Science & Engineering",
    institution: "National Institute of Technology",
    period: "2020 – Present",
    details: [
      "Teaching undergraduate and postgraduate courses in machine learning and data science",
      "Supervising Ph.D. and M.Tech research scholars",
      "Leading curriculum development for emerging technology courses",
      "Serving on academic administration and examination boards",
    ],
  },
  {
    role: "Associate Professor",
    department: "Department of Computer Science & Engineering",
    institution: "College of Engineering",
    period: "2014 – 2020",
    details: [
      "Conducted advanced research in medical image analysis",
      "Mentored postgraduate students on thesis projects",
      "Organized national-level workshops and seminars",
    ],
  },
  {
    role: "Assistant Professor",
    department: "Department of Information Technology",
    institution: "Institute of Engineering & Technology",
    period: "2008 – 2014",
    details: [
      "Developed foundational courses in programming and algorithms",
      "Published initial research on pattern recognition techniques",
      "Established undergraduate research mentorship programs",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="py-16 md:py-20">
    <div className="container">
      <FadeInSection>
        <h2 className="text-3xl font-bold mb-10 text-center">Academic &amp; Professional Experience</h2>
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
