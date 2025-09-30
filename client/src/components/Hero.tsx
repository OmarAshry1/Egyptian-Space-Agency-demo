import { Button } from "@/components/ui/button";
import { Rocket, Globe, Newspaper } from "lucide-react";
import BlurText from "@/components/BlurText";
import heroBackground from "@assets/generated_images/Space_nebula_hero_background_d65d7a82.png";
import dayBackground from "@assets/generated_images/day.png";
import { useTheme } from "@/hooks/use-theme";

export default function Hero() {
  const { theme } = useTheme();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${theme === "dark" ? heroBackground : dayBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
      
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-40 right-20 w-40 h-40 bg-ring/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="mb-8 animate-fade-in">
          <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tight mb-6 inline-flex items-baseline gap-2">
            <span>
              <BlurText
                text="Egyptian"
                delay={120}
                animateBy="words"
                direction="top"
                className="inline"
                spanClassName="agency-title-text select-none"
              />
            </span>
            <span>
              <BlurText
                text="Space Agency"
                delay={120}
                animateBy="words"
                direction="top"
                className="inline"
                spanClassName="agency-title-text select-none"
              />
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Leading Egypt's vision in space exploration, satellite technology, and cosmic research
          </p>
        </div>
        
        <div className="flex flex-wrap gap-4 justify-center mt-12 animate-slide-up">
          <Button 
            size="lg" 
            className="gap-2 hover-glow"
            onClick={() => scrollToSection('about')}
            data-testid="button-learn-more"
          >
            <Rocket className="w-5 h-5" />
            Learn More
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="gap-2 backdrop-blur-md bg-background/10 hover-glow"
            onClick={() => scrollToSection('missions')}
            data-testid="button-missions"
          >
            <Globe className="w-5 h-5" />
            Our Missions
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="gap-2 backdrop-blur-md bg-background/10 hover-glow"
            onClick={() => scrollToSection('news')}
            data-testid="button-news"
          >
            <Newspaper className="w-5 h-5" />
            Latest News
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
