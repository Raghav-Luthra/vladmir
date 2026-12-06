import { describe, it, expect, beforeAll } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "@/pages/Index";
import { translations } from "@/i18n/translations";
import {
  allPublications,
  eecsPublications,
  interdisciplinaryPublications,
} from "@/data/publications";

const locales = ["en", "ru", "sr", "zh", "de", "ar"] as const;

beforeAll(() => {
  class MockIntersectionObserver implements IntersectionObserver {
    readonly root = null;
    readonly rootMargin = "";
    readonly thresholds = [];
    disconnect() {}
    observe() {}
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
    unobserve() {}
  }
  window.IntersectionObserver = MockIntersectionObserver;
});

function collectKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      keys.push(...collectKeys(v as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

describe("portfolio i18n parity", () => {
  it("defines all six locales with matching recursive keys and array lengths", () => {
    const base = translations.en;
    const baseKeys = collectKeys(base);

    for (const locale of locales) {
      const t = translations[locale];
      expect(t, `missing locale ${locale}`).toBeDefined();
      expect(collectKeys(t)).toEqual(baseKeys);
      expect(t.hero.stats).toHaveLength(base.hero.stats.length);
      expect(t.about.labels).toHaveLength(t.about.values.length);
      expect(t.about.labels).toHaveLength(base.about.labels.length);
      expect(t.contact.labels).toHaveLength(t.contact.values.length);
      expect(t.contact.labels).toHaveLength(base.contact.labels.length);
      expect(t.experience.roles).toHaveLength(base.experience.roles.length);
      expect(t.research.areas).toHaveLength(base.research.areas.length);
      expect(t.teaching.blocks).toHaveLength(base.teaching.blocks.length);
      expect(t.achievements.items).toHaveLength(base.achievements.items.length);
      expect(t.achievements.committees).toHaveLength(base.achievements.committees.length);
      expect(t.achievements.reviews).toHaveLength(base.achievements.reviews.length);
      expect(t.achievements.affiliations).toHaveLength(base.achievements.affiliations.length);
    }
  });
});

describe("publications dataset", () => {
  it("contains all 71 CV publications with unique IDs", () => {
    expect(eecsPublications).toHaveLength(28);
    expect(interdisciplinaryPublications).toHaveLength(43);
    expect(allPublications).toHaveLength(71);

    const ids = new Set(allPublications.map((p) => p.id));
    expect(ids.size).toBe(71);
  });
});

describe("portfolio UI rendering and interactions", () => {
  it("renders updated CV highlights, filters publications by tab/year/search, and switches languages", () => {
    const { container } = render(
      <ThemeProvider>
        <LanguageProvider>
          <Index />
        </LanguageProvider>
      </ThemeProvider>
    );

    expect(screen.getAllByText(/DAAD Research Fellow/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/AtFrame DOO/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/П 2026\/0881/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/П 2026\/1174/).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("tab", { name: /All \(71\)/ }));
    expect(screen.getByText(/Complete Publication List \(71\)/)).toBeInTheDocument();
    expect(screen.getByText(/AgriNode – A Modular IoT Platform/)).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Filter by title/i);
    fireEvent.change(searchInput, { target: { value: "AgriNode" } });
    expect(screen.getByText(/AgriNode – A Modular IoT Platform/)).toBeInTheDocument();
    expect(screen.queryByText(/Agronomy, 12\(11\)/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Change language/i }));
    fireEvent.click(screen.getByRole("button", { name: /العربية/ }));
    expect(container.querySelector('[dir="rtl"]')).not.toBeNull();
  });

  it("uses WhatsApp redirection instead of email links", () => {
    const { container } = render(
      <ThemeProvider>
        <LanguageProvider>
          <Index />
        </LanguageProvider>
      </ThemeProvider>
    );

    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
    const waLinks = container.querySelectorAll('a[href="https://wa.me/381638435527"]');
    expect(waLinks.length).toBeGreaterThanOrEqual(2);
  });

  it("defaults to Gentleman's Blue and switches to Brown via the footer circles", () => {
    render(
      <ThemeProvider>
        <LanguageProvider>
          <Index />
        </LanguageProvider>
      </ThemeProvider>
    );

    const brownBtn = screen.getByRole("button", { name: /Parchment & Bronze theme/i });
    const blueBtn = screen.getByRole("button", { name: /Gentleman's Blue & Ivory theme/i });

    expect(document.documentElement.getAttribute("data-theme")).toBe("blue");
    expect(blueBtn).toHaveAttribute("aria-pressed", "true");
    expect(brownBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(brownBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("brown");
    expect(brownBtn).toHaveAttribute("aria-pressed", "true");
    expect(blueBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(blueBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("blue");
  });
});
