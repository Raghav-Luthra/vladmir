import FadeInSection from "@/components/FadeInSection";

const achievements = [
  "Published in IEEE Xplore — IcETRAN 2025, Čačak, Serbia",
  "Published in SCI-listed journal Agronomy (MDPI), 2022",
  "ERIH PLUS publication — SCIENCE International Journal, 2024",
  "Graduated first in class (MSc EE — Measurement-Information Systems, FTN, UNS) with GPA 10.0",
  "Graduated first in class (MSc EE — ICT, FTN, UNS) ahead of regular schedule",
  "Master's thesis grades: 10/10 across all three master programs",
  "Member of Scientific Committee — FUTURE-BME 2024 International Conference, FTN, UNS",
  "Member of Organization Committee — CESGED International Conference, Novi Sad (2023–2025)",
  "Peer reviewer for Acta IMEKO, IcETRAN 2025, and Ministry of Science project proposals",
  "Invited lecturer — CANU (Montenegrin Academy of Sciences and Arts), Podgorica, 2025",
  "2 registered patents (Intellectual Property Office of Serbia)",
];

const affiliations = [
  "IT Engineer — Faculty of Technical Sciences, University of Novi Sad",
  "Research Collaborator — Institute of Field and Vegetable Crops, Novi Sad (national institute)",
  "Partner — Proxima Ultra DOO, Science-Technology Park, Novi Sad",
  "Team Member — KALCEA Erasmus+ International Project (2020–2023)",
  "Collaborator — \"Finodit\" Auditing & Valuation House, Belgrade",
  "Collaborator — \"Konsultant\" Agency, Novi Sad",
  "Collaborator — \"Školska knjiga\" Publishing House, Novi Sad",
];

const AchievementsSection = () => (
  <section id="achievements" className="py-16 md:py-20">
    <div className="container max-w-3xl">
      <FadeInSection>
        <h2 className="text-3xl font-bold mb-8 text-center">Achievements &amp; Recognition</h2>
        <div className="space-y-3 mb-14">
          {achievements.map((a, i) => (
            <div key={i} className="bg-card rounded-md px-5 py-3 text-sm text-foreground/90 font-body">
              {a}
            </div>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection delay={0.1}>
        <h2 className="text-3xl font-bold mb-8 text-center">Professional Affiliations</h2>
        <div className="space-y-2">
          {affiliations.map((a, i) => (
            <div key={i} className="flex gap-2 text-sm text-foreground/85 font-body">
              <span className="text-primary">—</span>
              <span>{a}</span>
            </div>
          ))}
        </div>
      </FadeInSection>
    </div>
  </section>
);

export default AchievementsSection;
