import { Button } from "@/components/ui/button";
import FadeInSection from "@/components/FadeInSection";
import { Mail, MapPin, Linkedin, BookOpen, Globe } from "lucide-react";

const contactItems = [
  { icon: Mail, label: "Email", value: "arunprasath@nitexample.ac.in", href: "mailto:arunprasath@nitexample.ac.in" },
  { icon: MapPin, label: "Office", value: "Room 312, CSE Block, National Institute of Technology", href: undefined },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/drarunprasath", href: "https://linkedin.com/in/drarunprasath" },
  { icon: BookOpen, label: "Google Scholar", value: "Google Scholar Profile", href: "https://scholar.google.com" },
  { icon: Globe, label: "ResearchGate", value: "ResearchGate Profile", href: "https://researchgate.net" },
];

const ContactSection = () => (
  <section id="contact" className="py-16 md:py-20 bg-card">
    <div className="container max-w-2xl text-center">
      <FadeInSection>
        <h2 className="text-3xl font-bold mb-2">Academic Collaboration &amp; Contact</h2>
        <p className="text-muted-foreground font-body mb-8">
          Open to research collaborations, invited talks, and academic partnerships.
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
          <a href="mailto:arunprasath@nitexample.ac.in">Get in Touch</a>
        </Button>
      </FadeInSection>
    </div>
  </section>
);

export default ContactSection;
