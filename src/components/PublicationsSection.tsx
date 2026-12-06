import { useState, useMemo } from "react";
import { ExternalLink, Search, X } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  allPublications,
  eecsPublications,
  interdisciplinaryPublications,
  type Publication,
} from "@/data/publications";

type PubTab = "featured" | "eecs" | "interdisciplinary" | "all";

const featuredPublications = allPublications.filter((p) => p.featured);
const years = [2026, 2025, 2024, 2023, 2022] as const;

const PublicationRow = ({ pub, index }: { pub: Publication; index: number }) => {
  const linkHref = pub.doi ? `https://doi.org/${pub.doi}` : pub.url;
  const linkLabel = pub.doi ? `doi:${pub.doi}` : "Handle";

  return (
    <li className="group flex gap-4 py-4 border-b border-border/60 last:border-b-0 transition-colors hover:bg-card/35 px-2 -mx-2 rounded-sm">
      <span className="font-mono text-xs text-muted-foreground/80 pt-0.5 w-7 shrink-0 text-right tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex-1 min-w-0 text-sm leading-relaxed text-foreground/90 font-body">
        {pub.badges && pub.badges.length > 0 && (
          <span className="inline-flex flex-wrap gap-1.5 mr-2 mb-1 align-middle">
            {pub.badges.map((badge) => (
              <span
                key={badge}
                className="inline-block px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider rounded-sm bg-primary/15 text-accent border border-primary/30"
              >
                {badge}
              </span>
            ))}
          </span>
        )}
        <span>{pub.citation}</span>
        {linkHref && (
          <a
            href={linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 ml-2 px-1.5 py-0.5 rounded-sm bg-card/70 border border-border/80 font-mono text-[11px] text-accent hover:text-accent-foreground hover:bg-accent hover:border-accent transition-colors break-all"
          >
            <span>{linkLabel}</span>
            <ExternalLink className="w-2.5 h-2.5 flex-shrink-0" />
          </a>
        )}
      </div>
    </li>
  );
};

const PublicationsSection = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<PubTab>("featured");
  const [yearFilter, setYearFilter] = useState<number | null>(null);
  const [query, setQuery] = useState("");

  const tabs: { id: PubTab; label: string; count: number }[] = [
    { id: "featured", label: t("publications.tabFeatured"), count: featuredPublications.length },
    { id: "eecs", label: t("publications.tabEecs"), count: eecsPublications.length },
    { id: "interdisciplinary", label: t("publications.tabInterdisciplinary"), count: interdisciplinaryPublications.length },
    { id: "all", label: t("publications.tabAll"), count: allPublications.length },
  ];

  const baseItems =
    activeTab === "featured"
      ? featuredPublications
      : activeTab === "eecs"
      ? eecsPublications
      : activeTab === "interdisciplinary"
      ? interdisciplinaryPublications
      : allPublications;

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return baseItems.filter((pub) => {
      if (yearFilter !== null && pub.year !== yearFilter) return false;
      if (!trimmed) return true;
      return (
        pub.citation.toLowerCase().includes(trimmed) ||
        (pub.doi && pub.doi.toLowerCase().includes(trimmed)) ||
        (pub.badges && pub.badges.some((b) => b.toLowerCase().includes(trimmed)))
      );
    });
  }, [baseItems, yearFilter, query]);

  const activeDescription =
    activeTab === "featured"
      ? t("publications.featuredDesc")
      : activeTab === "eecs"
      ? t("publications.eecsDesc")
      : activeTab === "interdisciplinary"
      ? t("publications.interdisciplinaryDesc")
      : t("publications.allDesc");

  return (
    <section id="publications" className="py-20 md:py-28 bg-card/55 border-y border-border/70">
      <div className="container">
        <FadeInSection>
          <div className="text-center mb-10">
            <div className="mb-3">
              <span className="section-kicker">{t("publications.kicker")}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-3">{t("publications.heading")}</h2>
            <p className="text-sm sm:text-base text-muted-foreground font-body max-w-2xl mx-auto">
              {t("publications.summary")}
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Category tabs */}
            <div
              className="flex flex-wrap justify-center gap-2 mb-6"
              role="tablist"
              aria-label={t("publications.heading")}
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-body font-medium transition-all duration-200 border ${
                      isActive
                        ? "bg-accent text-accent-foreground border-accent shadow-[0_6px_18px_-10px_rgba(43,29,19,0.5)]"
                        : "bg-surface/90 text-foreground/80 border-border hover:border-primary/60 hover:text-accent"
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>

            <div className="folio-paper-surface rounded-md p-5 sm:p-8">
              {/* Filter & search bar */}
              <div className="flex flex-col gap-3 pb-5 mb-5 border-b border-border/80">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  {activeDescription}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-1 bg-background/80 border border-border rounded-sm p-0.5 w-fit">
                    <button
                      type="button"
                      onClick={() => setYearFilter(null)}
                      className={`px-2.5 py-1 font-mono text-[11px] rounded-sm transition-colors ${
                        yearFilter === null
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t("publications.allYears")}
                    </button>
                    {years.map((y) => (
                      <button
                        key={y}
                        type="button"
                        onClick={() => setYearFilter(yearFilter === y ? null : y)}
                        className={`px-2.5 py-1 font-mono text-[11px] rounded-sm transition-colors ${
                          yearFilter === y
                            ? "bg-accent text-accent-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {y}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-[260px]">
                    <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={t("publications.searchPlaceholder")}
                      aria-label={t("publications.searchPlaceholder")}
                      className="w-full pl-8 pr-7 py-1.5 text-xs font-body bg-background/80 border border-border rounded-sm text-foreground placeholder:text-muted-foreground/75 focus:outline-none focus:border-primary"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label="Clear filter"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {filteredItems.length > 0 ? (
                <ol dir="ltr" className="text-left divide-y-0">
                  {filteredItems.map((pub, idx) => (
                    <PublicationRow key={pub.id} pub={pub} index={idx} />
                  ))}
                </ol>
              ) : (
                <p className="py-10 text-center text-sm text-muted-foreground font-body">
                  {t("publications.emptyState")}
                </p>
              )}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default PublicationsSection;
