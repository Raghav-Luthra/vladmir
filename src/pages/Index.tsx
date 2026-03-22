import { SiteHeader, SiteFooter } from "@/components/SiteLayout";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import PublicationsSection from "@/components/PublicationsSection";
import ResearchSection from "@/components/ResearchSection";
import TeachingSection from "@/components/TeachingSection";
import AchievementsSection from "@/components/AchievementsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => (
  <>
    <SiteHeader />
    <main>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <PublicationsSection />
      <ResearchSection />
      <TeachingSection />
      <AchievementsSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </>
);

export default Index;
