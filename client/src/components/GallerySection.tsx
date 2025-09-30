import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import satelliteImage from "@assets/generated_images/Egyptian_satellite_orbiting_Earth_c630b567.png";
import marsRoverImage from "@assets/generated_images/Egyptian_Mars_rover_concept_07d342b8.png";
import lunarBaseImage from "@assets/generated_images/Egyptian_lunar_base_concept_1b7b9585.png";
import missionControlImage from "@assets/generated_images/EGSA_mission_control_center_ae864b8d.png";

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { ref, isInView } = useInView();

  const gallery = [
    {
      image: satelliteImage,
      title: "EgyptSat in Orbit",
      category: "Satellites",
    },
    {
      image: missionControlImage,
      title: "Mission Control Center",
      category: "Facilities",
    },
    {
      image: marsRoverImage,
      title: "Mars Rover Concept",
      category: "Future Missions",
    },
    {
      image: lunarBaseImage,
      title: "Lunar Research Station",
      category: "Exploration",
    },
  ];

  return (
    <>
      <section id="gallery" className="py-20 md:py-32 px-6 bg-card/30">
        <div ref={ref} className="max-w-7xl mx-auto">
          <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Gallery
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our missions, facilities, and technological achievements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {gallery.map((item, index) => (
              <Card
                key={index}
                className={`overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-500 hover:scale-105 group ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => setSelectedImage(item.image)}
                data-testid={`card-gallery-${index}`}
              >
                <div className="relative h-64">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="font-heading font-semibold text-sm mb-1">
                      {item.title}
                    </p>
                    <p className="text-xs text-ring">{item.category}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0 bg-background/95 backdrop-blur-lg">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 rounded-full bg-background/80 p-2 hover-elevate active-elevate-2"
            data-testid="button-close-lightbox"
          >
            <X className="w-5 h-5" />
          </button>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Gallery preview"
              className="w-full h-auto rounded-md"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
