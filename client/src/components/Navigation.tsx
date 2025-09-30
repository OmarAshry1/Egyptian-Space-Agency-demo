import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import logoImage from "@assets/generated_images/egsa_logo.png";
import { useLocation } from "wouter";
import { useTheme } from "@/hooks/use-theme";
// 3rd-party toggle (ESM named export). Package depends on CJS 'shallowequal'; we pre-bundle a shim.
import { DayAndNightToggle } from "react-day-and-night-toggle";
import "@/shims/shallowequal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import CardMenu from "@/components/CardMenu";

export default function Navigation() {
  const { theme, setTheme } = useTheme();
  const [switchChecked, setSwitchChecked] = useState(theme === "dark");
  useEffect(() => setSwitchChecked(theme === "dark"), [theme]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [, navigate] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = [
        "about",
        "missions",
        "ait-center",
        "capacity",
        "media",
        "careers",
        "contact",
        "news",
        "gallery",
      ];
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setIsMobileMenuOpen(false);
      return;
    }
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { id: "missions", label: "Space Programs" },
    { id: "ait-center", label: "AIT Center" },
    { id: "capacity", label: "Capacity Building" },
    { id: "media", label: "Media" },
    { id: "careers", label: "Opportunities" },
    { id: "contact", label: "Contact Us" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-3 hover-elevate active-elevate-2 rounded-md px-3 py-2"
              data-testid="button-home"
            >
              <img src={logoImage} alt="EGSA Logo" className="w-10 h-10" />
              <span className="font-heading text-xl font-semibold hidden md:block">EGSA</span>
            </button>

            <div className="hidden lg:flex items-center gap-1">
              <Button
                key="home"
                variant="ghost"
                onClick={() => navigate("/")}
                data-testid="link-home"
                className={activeSection === "home" ? "bg-primary/10 text-primary" : ""}
              >
                Home
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" data-testid="link-about" className="gap-1">
                    About us
                    <ChevronDown className="w-4 h-4 opacity-70" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  sideOffset={8}
                  className="min-w-[16rem] bg-background/90 backdrop-blur-lg border-border shadow-xl ring-1 ring-white/10"
                >
                  <DropdownMenuItem
                    className="rounded-md hover:bg-primary/10 hover:text-primary"
                    onClick={() => navigate("/about")}
                  >
                    About Egyptian Space Agency
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="rounded-md hover:bg-primary/10 hover:text-primary"
                    onClick={() => navigate("/iso")}
                  >
                    ISO certificate
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="rounded-md hover:bg-primary/10 hover:text-primary"
                    onClick={() => navigate("/policy")}
                  >
                    Policy and int. Relations
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {navItems.map((item) => (
              <Button
                  key={item.id}
                  variant="ghost"
                  onClick={() => scrollToSection(item.id)}
                  data-testid={`link-${item.id}`}
                  className={activeSection === item.id ? "bg-primary/10 text-primary" : ""}
                >
                  {item.label}
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              <div className="block lg:hidden relative z-50 pointer-events-auto">
                <DayAndNightToggle
                  checked={switchChecked}
                  onChange={() => { setSwitchChecked((v) => !v); setTheme(switchChecked ? "light" : "dark"); }}
                  size={20}
                />
              </div>
              <div className="hidden lg:block relative z-50 pointer-events-auto">
                <DayAndNightToggle
                  checked={switchChecked}
                  onChange={() => { setSwitchChecked((v) => !v); setTheme(switchChecked ? "light" : "dark"); }}
                  size={22}
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-background/95 backdrop-blur-lg pt-20">
          <div className="p-4">
            <CardMenu
              items={[
                {
                  label: "About",
                  bgColor: "#0D0716",
                  textColor: "#fff",
                  links: [
                    { label: "About EGSA", ariaLabel: "About Egyptian Space Agency", onClick: () => navigate("/about") },
                    { label: "ISO certificate", ariaLabel: "ISO certificate", onClick: () => navigate("/iso") },
                    { label: "Policy & Relations", ariaLabel: "Policy and international relations", onClick: () => navigate("/policy") },
                  ],
                },
                {
                  label: "Explore",
                  bgColor: "#170D27",
                  textColor: "#fff",
                  links: [
                    { label: "Home", ariaLabel: "Home", onClick: () => navigate("/") },
                    { label: "Space Programs", ariaLabel: "Space Programs", onClick: () => scrollToSection("missions") },
                    { label: "AIT Center", ariaLabel: "AIT Center", onClick: () => scrollToSection("ait-center") },
                  ],
                },
                {
                  label: "More",
                  bgColor: "#271E37",
                  textColor: "#fff",
                  links: [
                    { label: "Capacity Building", ariaLabel: "Capacity Building", onClick: () => scrollToSection("capacity") },
                    { label: "Media", ariaLabel: "Media", onClick: () => scrollToSection("media") },
                    { label: "Opportunities", ariaLabel: "Opportunities", onClick: () => scrollToSection("careers") },
                    { label: "Contact Us", ariaLabel: "Contact Us", onClick: () => scrollToSection("contact") },
                  ],
                },
              ]}
              baseColor="#fff"
            />
          </div>
        </div>
      )}
    </>
  );
}
