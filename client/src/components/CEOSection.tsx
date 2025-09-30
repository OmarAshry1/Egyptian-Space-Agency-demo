import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ceoImage from "@assets/generated_images/sherif_sedky.png";

export default function CEOSection() {
  const [expanded, setExpanded] = useState(false);

  const fullMessage = useMemo(
    () =>
      [
        "Modern technology has changed a lot of what we know about geodesy and geography, and it has facilitated a lot of the tools and equipment we use.",
        "On this path, it has changed power centers and reached what was considered impossible. Large cities have become small villages and discreet societies are just a form of cultural diversity.",
        "It brought to the world many contradictions, some of which are useful and some that are not.",
        "This technology is a product of applying scientific knowledge which a human being still discovers day after day thanks to his ability to scientific research and innovation. Therefore, as a society on this earth, we will not be able to achieve the real benefit of the technology of the era unless we can use its tools and practice its methods.",
        "The Egyptian Space Agency is one of the tools launched by the Egyptian state to be able in the era of advanced technology, thanks to God and the will of the political leadership of the Egyptian country, it was entrusted with the task of developing satellite technology, and with all the opportunities it provides to manage the resources of the country using space technology for communications, imaging and positioning, and what it provides This technology is one of the great opportunities for developing the country in the fields of agriculture, mining, telecommunications, and participating strongly in the era of the fourth industrial revolution.",
        "We at the Egyptian Space Agency are open to cooperation and integration with all national and international parties, in a manner that realizes the implementation of space technology for the benefit of Egyptian society and it progress.",
      ].join(" "),
    [],
  );

  const previewMessage = useMemo(() => {
    const limit = 260;
    if (fullMessage.length <= limit) return fullMessage;
    return fullMessage.slice(0, limit).trimEnd() + "…";
  }, [fullMessage]);

  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Card className="p-6 md:p-10 bg-card/40 border-border/60">
          <div className="grid grid-cols-1 md:grid-cols-[auto,1fr] gap-8 items-center">
            <div className="flex flex-col items-center md:items-start">
              <div className="w-44 h-44 rounded-full overflow-hidden ring-2 ring-primary/50 shadow-lg mb-4">
                <img
                  src={ceoImage}
                  alt="Prof.Dr Sherif Sedky portrait"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <div className="font-heading text-xl md:text-2xl font-semibold text-primary">
                  Prof.Dr Sherif Sedky
                </div>
                <div className="text-sm md:text-base text-muted-foreground">
                  Chief Executive Officer
                </div>
              </div>
            </div>

            <div>
              <p className="leading-relaxed text-base md:text-lg mb-6">
                {expanded ? fullMessage : previewMessage}
              </p>
              <Button
                onClick={() => setExpanded((v) => !v)}
                data-testid="button-toggle-ceo-message"
                className="rounded-full px-6"
              >
                {expanded ? "Less" : "More"}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}


