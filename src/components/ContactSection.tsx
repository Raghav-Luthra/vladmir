import { Button } from "@/components/ui/button";
import FadeInSection from "@/components/FadeInSection";
import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = [Mail, Phone, MapPin, Globe];
const hrefs = [
  "mailto:vladimirpejanovic@uns.ac.rs",
  "tel:+381638435527",
  undefined,
  "https://www.ftn.uns.ac.rs",
];

const ContactSection = () => {
  const { t, tArray } = useLanguage();
  const labels = tArray("contact.labels");
  const values = tArray("contact.values");

  return (
    <section id="contact" className="py-16 md:py-20 bg-card">
      <div className="container max-w-2xl text-center">
        <FadeInSection>
          <h2 className="text-3xl font-bold mb-2">{t("contact.heading")}</h2>
          <p className="text-muted-foreground font-body mb-8">{t("contact.subtitle")}</p>
          <div className="text-left rtl:text-right space-y-4 mb-8">
            {labels.map((label, i) => {
              const Icon = icons[i];
              const href = hrefs[i];
              return (
                <div key={i} className="flex items-start gap-3">
                  <Icon className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <div>
                    <span className="text-xs uppercase tracking-wide text-accent font-semibold font-body block">
                      {label}
                    </span>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-body text-foreground/90 hover:text-primary transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {values[i]}
                      </a>
                    ) : (
                      <span className="text-sm font-body text-foreground/90">{values[i]}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <Button size="lg" asChild>
            <a href="mailto:vladimirpejanovic@uns.ac.rs">{t("contact.cta")}</a>
          </Button>
        </FadeInSection>
      </div>
    </section>
  );
};

export default ContactSection;
