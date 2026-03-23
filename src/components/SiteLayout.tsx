import FadeInSection from "@/components/FadeInSection";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Publications", href: "#publications" },
  { label: "Research", href: "#research" },
  { label: "Education", href: "#teaching" },
  { label: "Contact", href: "#contact" },
];

const SiteHeader = () => (
  <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
    <div className="container flex items-center justify-between h-14">
      <a href="#" className="font-heading text-lg font-bold text-accent">
        V. R. Pejanović
      </a>
      <nav className="hidden md:flex gap-6">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-body text-foreground/75 hover:text-accent transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  </header>
);

const SiteFooter = () => (
  <footer className="py-8 border-t border-border">
    <div className="container text-center">
      <p className="text-xs text-muted-foreground font-body">
        © {new Date().getFullYear()} Vladimir R. Pejanović. All rights reserved.
      </p>
    </div>
  </footer>
);

export { SiteHeader, SiteFooter };
