import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import missionControlImage from "@assets/generated_images/EGSA_mission_control_center_ae864b8d.png";
import satelliteImage from "@assets/generated_images/Egyptian_satellite_orbiting_Earth_c630b567.png";
import lunarBaseImage from "@assets/generated_images/Egyptian_lunar_base_concept_1b7b9585.png";
 

export default function NewsSection() {
  const { ref, isInView } = useInView();
  const news = [
    {
      title: "Axiom Space Partners with EGSA to Advance Space Exploration",
      date: "May 23, 2024",
      category: "Partnerships",
      image: missionControlImage,
      excerpt: "EGSA signs MoU with Axiom Space for collaboration on space exploration, research activities, and human spaceflight missions...",
    },
    {
      title: "Egypt Joins China's Chang'e 7 Lunar Mission",
      date: "June 12, 2024",
      category: "Lunar Exploration",
      image: lunarBaseImage,
      excerpt: "EGSA partners with China and Bahrain to develop LunaCam hyperspectral imaging camera for analyzing lunar surface materials in 2026...",
    },
    {
      title: "NExSAT-1 Successfully Launched",
      date: "February 3, 2024",
      category: "Launches",
      image: satelliteImage,
      excerpt: "Egypt's most recent satellite addition brings the nation's fleet to 14 satellites, strengthening space capabilities...",
    },
    {
      title: "African Space Agency Headquarters Opens in Cairo",
      date: "January 8, 2025",
      category: "Leadership",
      image: missionControlImage,
      excerpt: "Egypt hosts the African Space Agency at Space City, solidifying its role as a leading space power in Africa...",
    },
    {
      title: "Largest AIT Centre in Africa Completed",
      date: "September 2024",
      category: "Infrastructure",
      image: satelliteImage,
      excerpt: "Assembly, Integration, and Testing Centre completed with China's assistance, establishing Egypt's leading satellite manufacturing capabilities...",
    },
    {
      title: "SPINX Satellite Mission Preparation",
      date: "December 2024",
      category: "Missions",
      image: satelliteImage,
      excerpt: "Plasma analysis satellite scheduled for transport to launch site in Q1 2025, advancing Egypt's space research capabilities...",
    },
  ];

  return (
    <section id="news" className="py-20 md:py-32 px-6">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Latest News
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with our latest achievements and announcements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <Card
              key={index}
              className={`overflow-hidden hover-elevate active-elevate-2 hover-glow transition-all duration-500 group ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              data-testid={`card-news-${index}`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{item.date}</span>
                  <span className="mx-2">•</span>
                  <span className="text-ring">{item.category}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {item.excerpt}
                </p>
                <Button
                  variant="ghost"
                  className="gap-2 p-0 h-auto hover:gap-3 transition-all"
                  data-testid={`button-read-more-${index}`}
                >
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
