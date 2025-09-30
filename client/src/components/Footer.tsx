import { Rocket } from "lucide-react";
import { SiX, SiFacebook, SiLinkedin, SiInstagram } from "react-icons/si";
import logoImage from "@assets/generated_images/egsa_logo.png";

export default function Footer() {
  const footerLinks = {
    about: [
      { label: "Our Mission", href: "#" },
      { label: "Leadership", href: "#" },
      { label: "History", href: "#" },
      { label: "Partners", href: "#" },
    ],
    programs: [
      { label: "Active Missions", href: "#" },
      { label: "Research", href: "#" },
      { label: "Technology", href: "#" },
      { label: "Education", href: "#" },
    ],
    resources: [
      { label: "Media Center", href: "#" },
      { label: "Publications", href: "#" },
      { label: "Data Portal", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: SiFacebook, label: "Facebook", href: "https://www.facebook.com/EgSA.Egypt" },
    { icon: SiInstagram, label: "Instagram", href: "https://www.instagram.com/egsa_egyptianspaceagency/" },
    { icon: SiLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/egyptian-space-agency" },
    { icon: SiX, label: "X", href: "https://x.com/EgyptianSpace" },
  ];

  return (
    <footer className="bg-card/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImage} alt="EGSA Logo" className="w-12 h-12" />
              <span className="font-heading text-2xl font-semibold">
                Egyptian Space Agency
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Leading Egypt's vision in space exploration, satellite technology, and cosmic research.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-md bg-muted/50 flex items-center justify-center hover-elevate active-elevate-2 transition-all"
                    data-testid={`link-social-${social.label.toLowerCase()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">About</h3>
            <ul className="space-y-3">
              {footerLinks.about.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-about-${index}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Programs</h3>
            <ul className="space-y-3">
              {footerLinks.programs.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-programs-${index}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-resources-${index}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2025 Egyptian Space Agency. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-terms">
                Terms of Service
              </a>
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-accessibility">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
