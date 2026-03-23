import { Button } from "@/components/ui/button";
import FadeInSection from "@/components/FadeInSection";
import { Mail, MapPin, Phone, Globe } from "lucide-react";

const contactItems = [
  { icon: Mail, label: "Email", value: "vladimirpejanovic@uns.ac.rs", href: "mailto:vladimirpejanovic@uns.ac.rs" },
  { icon: Phone, label: "Phone", value: "+381 (0) 63 843 5527", href: "tel:+381638435527" },
  { icon: MapPin, label: "Location", value: "Novi Sad, Republic of Serbia", href: undefined },
  { icon: Globe, label: "Institution", value: "Faculty of Technical Sciences, University of Novi Sad", href: "https://www.ftn.uns.ac.rs" },
];

const ContactSection = () => (
  <section id="contact" className="py-16 md:py-20 bg-card">
    <div className="container max-w-2xl text-center">
      <FadeInSection>
        <h2 className="text-3xl font-bold mb-2">Collaboration &amp; Contact</h2>
        <p className="text-muted-foreground font-body mb-8">
          Open to research collaborations, international projects, and academic partnerships.
        </p>
        <div className="text-left space-y-4 mb-8">
          {contactItems.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <item.icon className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
              <div>
                <span className="text-xs uppercase tracking-wide text-accent font-semibold font-body block">
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-sm font-body text-foreground/90 hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="text-sm font-body text-foreground/90">{item.value}</span>
                )}
              </div>
            </div>
          ))}
        </div>
        <Button size="lg" asChild>
          <a href="mailto:vladimirpejanovic@uns.ac.rs">Get in Touch</a>
        </Button>
      </FadeInSection>
    </div>
  </section>
);

export default ContactSection;
