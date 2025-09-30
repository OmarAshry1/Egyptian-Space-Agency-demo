import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StarfieldBackground from "@/components/StarfieldBackground";

export default function PolicyRelations() {
  return (
    <div className="relative min-h-screen">
      <StarfieldBackground />
      <Navigation />
      <main className="relative z-10 py-28 px-6">
        <div className="max-w-5xl mx-auto space-y-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-center">International Cooperation</h1>
          <div className="space-y-4 leading-relaxed">
            <p>
              The international relations of the country support and develop its relations and contacts with the outside
              world in order to explore the possibilities of cooperation between different countries, and to learn about
              and benefit from scientific and technical developments in the field of space.
            </p>
            <p className="font-heading text-xl">To start achieving international cooperation, the following must be done:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>a strategy for the state in space and action through international cooperation.</li>
              <li>Coordination of relations between Egypt and different countries, by specifying ways of cooperation with each country</li>
              <li>to identify the potential in Egypt, and the efforts to develop these capabilities.</li>
              <li>Identification of the political, strategic and economic dimensions of international cooperation</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}


