import FadeInSection from "@/components/FadeInSection";

const achievements = [
  "Best Research Paper Award — IEEE International Conference on Biomedical Engineering, 2023",
  "DST-SERB Early Career Research Award, 2019",
  "Outstanding Faculty Award — National Institute of Technology, 2021",
  "Invited Speaker — ACM Conference on Health Informatics, 2022",
  "UGC Major Research Project Grant Recipient, 2023",
  "Certified Reviewer — Elsevier & Springer Journals",
  "Best Teacher Award — College of Engineering, 2017",
];

const affiliations = [
  "Senior Member, IEEE",
  "Life Member, Computer Society of India (CSI)",
  "Member, Association for Computing Machinery (ACM)",
  "Editorial Board Member, Journal of Medical Imaging & Health Informatics",
  "Reviewer, IEEE Transactions on Medical Imaging",
  "Member, Indian Society for Technical Education (ISTE)",
];

const AchievementsSection = () => (
  <section id="achievements" className="py-16 md:py-20">
    <div className="container max-w-3xl">
      <FadeInSection>
        <h2 className="text-3xl font-bold mb-8 text-center">Academic Achievements</h2>
        <div className="space-y-3 mb-14">
          {achievements.map((a, i) => (
            <div key={i} className="bg-card rounded-md px-5 py-3 text-sm text-foreground/90 font-body">
              {a}
            </div>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection delay={0.1}>
        <h2 className="text-3xl font-bold mb-8 text-center">Memberships &amp; Academic Associations</h2>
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
