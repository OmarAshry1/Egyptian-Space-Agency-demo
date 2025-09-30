import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StarfieldBackground from "@/components/StarfieldBackground";
import isoImage from "@assets/generated_images/iso.jpg";

export default function IsoCertificate() {
  return (
    <div className="relative min-h-screen">
      <StarfieldBackground />
      <Navigation />
      <main className="relative z-10 py-28 px-6">
        <div className="max-w-5xl mx-auto space-y-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-center">ISO/IEC 27001:2013</h1>
          <div className="rounded-xl overflow-hidden ring-1 ring-white/10 bg-card/30">
            <img src={isoImage} alt="EGSA ISO Certificate" className="w-full h-auto object-contain" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}


