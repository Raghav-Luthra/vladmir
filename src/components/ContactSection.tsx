import { useState } from "react";
import { Button } from "@/components/ui/button";
import FadeInSection from "@/components/FadeInSection";
import { MessageCircle, MapPin, Phone, Globe, ArrowRight, Copy, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const WHATSAPP_URL = "https://wa.me/381638435527";
const PHONE_NUMBER = "+381638435527";

const icons = [MessageCircle, Phone, MapPin, Globe];
const hrefs = [
  WHATSAPP_URL,
  `tel:${PHONE_NUMBER}`,
  undefined,
  "https://www.ftn.uns.ac.rs",
];

const ContactSection = () => {
  const { t, tArray } = useLanguage();
  const labels = tArray("contact.labels");
  const values = tArray("contact.values");
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_NUMBER);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted environments
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-card/55 border-t border-border/70">
      <div className="container max-w-3xl">
        <FadeInSection>
          <div className="text-center mb-10">
            <div className="mb-3">
              <span className="section-kicker">{t("contact.kicker")}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-3">{t("contact.heading")}</h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">{t("contact.subtitle")}</p>
          </div>

          <div className="folio-paper-surface rounded-md p-6 sm:p-10">
            <div className="grid sm:grid-cols-2 gap-6 text-left rtl:text-right mb-9">
              {labels.map((label, i) => {
                const Icon = icons[i];
                const href = hrefs[i];
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3.5 p-3.5 rounded-sm bg-background/70 border border-border/70"
                  >
                    <div className="w-9 h-9 rounded-sm bg-card/80 border border-border flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-accent" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent font-medium block mb-1">
                        {label}
                      </span>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm font-body text-foreground/90 hover:text-accent transition-colors break-words editorial-link"
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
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

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 border-t border-border/65">
              <Button
                size="lg"
                className="rounded-none px-8 tracking-[0.16em] uppercase text-xs font-body bg-accent text-accent-foreground hover:bg-heading transition-colors"
                asChild
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t("contact.cta")}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </a>
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={handleCopyPhone}
                className="rounded-none px-6 tracking-[0.14em] uppercase text-xs font-body border-border hover:border-primary/70 hover:bg-card/60"
              >
                {copied ? (
                  <span className="inline-flex items-center gap-2 text-accent">
                    <Check className="w-3.5 h-3.5" />
                    <span>{t("contact.copied")}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t("contact.copyPhone")}</span>
                  </span>
                )}
              </Button>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default ContactSection;
