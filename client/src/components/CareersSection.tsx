import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Rocket, Users, GraduationCap, ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function CareersSection() {
  const { ref, isInView } = useInView();
  const opportunities = [
    {
      icon: Rocket,
      title: "Space Engineering",
      description: "Join our team developing next-generation satellite and spacecraft technology",
    },
    {
      icon: Users,
      title: "Research Programs",
      description: "Collaborate with international scientists on groundbreaking space research",
    },
    {
      icon: GraduationCap,
      title: "Internships",
      description: "Gain hands-on experience with Egypt's leading space exploration programs",
    },
  ];

  return (
    <section id="careers" className="py-20 md:py-32 px-6">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Join Our Mission
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Be part of Egypt's journey to explore the cosmos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {opportunities.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className={`p-8 text-center hover-elevate active-elevate-2 transition-all duration-500 hover:scale-105 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
                data-testid={`card-opportunity-${index}`}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-semibold mb-4">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-primary/10 via-ring/10 to-primary/10 rounded-lg p-12 text-center">
          <h3 className="font-heading text-3xl font-bold mb-4">
            Ready to Explore the Future?
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover career opportunities and be part of groundbreaking space missions
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="gap-2" data-testid="button-view-positions">
              View Open Positions
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2" data-testid="button-apply-internship">
              Apply for Internship
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
