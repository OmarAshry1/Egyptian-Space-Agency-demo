import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useInView } from "@/hooks/useInView";
import satelliteImage from "@assets/generated_images/Egyptian_satellite_orbiting_Earth_c630b567.png";
import marsRoverImage from "@assets/generated_images/Egyptian_Mars_rover_concept_07d342b8.png";
import lunarBaseImage from "@assets/generated_images/Egyptian_lunar_base_concept_1b7b9585.png";

export default function MissionsSection() {
  const { ref, isInView } = useInView();
  const missions = [
    {
      title: "EgyptSat-X1",
      status: "Active",
      statusColor: "bg-green-500",
      image: satelliteImage,
      description: "Advanced earth observation satellite monitoring climate and agriculture",
      launch: "2023",
    },
    {
      title: "Mars Explorer",
      status: "Planned",
      statusColor: "bg-blue-500",
      image: marsRoverImage,
      description: "Egyptian rover mission to explore Martian surface and search for resources",
      launch: "2028",
    },
    {
      title: "Lunar Gateway",
      status: "Development",
      statusColor: "bg-yellow-500",
      image: lunarBaseImage,
      description: "Permanent lunar research station for scientific experiments",
      launch: "2030",
    },
  ];

  return (
    <section id="missions" className="py-20 md:py-32 px-6 bg-card/30">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Our Missions
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Pushing the boundaries of space exploration and scientific discovery
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {missions.map((mission, index) => (
            <Card
              key={index}
              className={`overflow-hidden hover-elevate active-elevate-2 transition-all duration-500 hover:scale-105 group ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              data-testid={`card-mission-${index}`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={mission.image}
                  alt={mission.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <Badge
                  className={`absolute top-4 right-4 ${mission.statusColor} text-white`}
                  data-testid={`badge-status-${index}`}
                >
                  {mission.status}
                </Badge>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-heading text-2xl font-semibold">
                    {mission.title}
                  </h3>
                  <span className="font-mono text-sm text-ring">
                    {mission.launch}
                  </span>
                </div>
                <p className="text-muted-foreground">
                  {mission.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
