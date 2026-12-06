import { useState, useEffect } from "react";
import { Menu, X, ArrowUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const navItems = [
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "publications", href: "#publications" },
  { key: "research", href: "#research" },
  { key: "education", href: "#teaching" },
  { key: "recognition", href: "#achievements" },
  { key: "contact", href: "#contact" },
];

const SiteHeader = () => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 18);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? "bg-background/95 border-border/90 header-elevated"
          : "bg-background/85 border-border/50"
      }`}
    >
      <div className="container flex items-center justify-between h-16">
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 text-accent transition-colors hover:text-heading"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 border border-primary/50 bg-card/70 font-heading text-sm font-semibold tracking-wider text-accent group-hover:border-accent transition-colors">
            VP
          </span>
          <span className="font-heading text-xl font-semibold tracking-tight">
            V. R. Pejanović
          </span>
        </a>

        <div className="flex items-center gap-3 md:gap-5">
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="editorial-link text-[13px] font-body font-medium tracking-wide text-foreground/75 hover:text-accent transition-colors py-1"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </nav>

          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-border bg-background/80 text-foreground/80 hover:text-accent hover:border-primary/60 transition-colors"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden border-t border-border/70 bg-background/98 backdrop-blur-md"
          aria-label="Mobile navigation"
        >
          <div className="container py-3 grid grid-cols-2 gap-1.5">
            {navItems.map((item, idx) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded text-sm font-body text-foreground/85 hover:bg-card/80 hover:text-accent transition-colors"
              >
                <span className="font-mono text-[10px] text-primary">0{idx + 1}</span>
                <span>{t(`nav.${item.key}`)}</span>
              </a>
            ))}
          </div>
        </nav>
      )}

      {/* Reading progress hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-accent via-primary to-accent/80 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
};

const SiteFooter = () => {
  const { t } = useLanguage();
  const { theme, setTheme } = useTheme();

  return (
    <footer className="relative py-12 bg-background border-t border-border/80">
      <div className="container">
        <div className="editorial-rule mb-8 max-w-md mx-auto" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left rtl:md:text-right">
          <div>
            <p className="font-heading text-lg font-semibold text-heading">
              {t("hero.name")}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              {t("welcome.institution")}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <div
              className="theme-swatch-group"
              role="group"
              aria-label={t("footer.themeLabel")}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground pr-0.5">
                {t("footer.themeLabel")}
              </span>
              <button
                type="button"
                onClick={() => setTheme("brown")}
                aria-label={t("footer.themeBrown")}
                aria-pressed={theme === "brown"}
                title={t("footer.themeBrown")}
                className="theme-swatch theme-swatch--brown"
              />
              <button
                type="button"
                onClick={() => setTheme("blue")}
                aria-label={t("footer.themeBlue")}
                aria-pressed={theme === "blue"}
                title={t("footer.themeBlue")}
                className="theme-swatch theme-swatch--blue"
              />
            </div>

            <p className="text-xs text-muted-foreground font-body">
              {t("footer.copyright").replace("{year}", new Date().getFullYear().toString())}
            </p>

            <a
              href="#"
              aria-label={t("footer.backToTop")}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:text-primary transition-colors"
            >
              <span>{t("footer.backToTop")}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export { SiteHeader, SiteFooter };
