import { Card } from "@/components/ui/card";
 
import { Eye, Target, Shield } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function AboutSection() {
  const { ref, isInView } = useInView();

  const items = [
    {
      icon: Eye,
      title: "Vision",
      description:
        "Egypt is a responsible user for outer space having the ability to carry outer space missions serving its national development and security objectives and competent of being an active member in global space initiatives. Egypt will be capable of carrying out deep space missions to explore and use space resources.",
    },
    {
      icon: Target,
      title: "Mission",
      description:
        "To promote the peaceful use of space, develop space systems at the national level through investment in human capital development, leveraging the space industry for sustainable future, supporting research and development, drive innovations, enhancing space outreach, and developing of reliable, responsive and viable economical solutions to serve the national objectives.",
    },
    {
      icon: Shield,
      title: "ISO Certificate",
      description:
        "EgSA is certified to ISO/IEC 27001:2013 for its Information Security Management System (ISMS). This certification confirms that risks to information and systems are identified and managed, and that security controls are implemented and continually improved across our operations.",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 px-6">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            About EGSA
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Pioneering Egypt's journey into space exploration and satellite technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className={`p-6 hover-elevate active-elevate-2 hover-glow transition-all duration-500 hover:scale-105 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-about-${index}`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
