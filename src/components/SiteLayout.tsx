import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const navKeys = ["about", "experience", "publications", "research", "education", "contact"];
const navHrefs = ["#about", "#experience", "#publications", "#research", "#teaching", "#contact"];

const SiteHeader = () => {
  const { t } = useLanguage();
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container flex items-center justify-between h-14">
        <a href="#" className="font-heading text-lg font-bold text-accent">
          V. R. Pejanović
        </a>
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-6">
            {navKeys.map((key, i) => (
              <a
                key={key}
                href={navHrefs[i]}
                className="text-sm font-body text-foreground/75 hover:text-accent transition-colors"
              >
                {t(`nav.${key}`)}
              </a>
            ))}
          </nav>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
};

const SiteFooter = () => {
  const { t } = useLanguage();
  return (
    <footer className="py-8 border-t border-border">
      <div className="container text-center">
        <p className="text-xs text-muted-foreground font-body">
          {t("footer.copyright").replace("{year}", new Date().getFullYear().toString())}
        </p>
      </div>
    </footer>
  );
};

export { SiteHeader, SiteFooter };
