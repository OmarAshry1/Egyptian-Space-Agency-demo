import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StarfieldBackground from "@/components/StarfieldBackground";
import egsaStaff from "@assets/generated_images/egsaStaff.jpeg";

export default function AboutEgsa() {
  return (
    <div className="relative min-h-screen">
      <StarfieldBackground />
      <Navigation />
      <main className="relative z-10 py-28 px-6">
        <div className="max-w-5xl mx-auto space-y-10">
          <header className="text-center">
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-3">About Egyptian Space Agency</h1>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              The Egyptian Space Agency is an Egyptian public economic authority established in August 2019, with a
              legal personality and affiliated with the President of the Arab Republic of Egypt. Established by the Law
              No. 3 of 2018 which aims to create, transfer space technology development, localization and own
              self-capabilities to build & launch satellites from Egyptian territory. In 2022, The Egyptian President
              Abdel Fattah Al-Sisi announced the appointment of Prof.Dr. Sherif Sedky as the CEO of the Egyptian Space
              Agency.
            </p>
          </header>

          <div className="rounded-xl overflow-hidden ring-1 ring-white/10 bg-card/30">
            <img src={egsaStaff} alt="EGSA Staff" className="w-full h-auto object-cover" />
          </div>

          <section className="space-y-6">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold">Vision</h2>
            <p>
              Egypt is a responsible user for outer space having the ability to carry outer space missions serving its
              national development and security objectives and competent of being an active member in global space
              initiatives. Egypt will be capable of carrying out deep space missions to explore and use space
              resources.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold">Mission</h2>
            <p>
              To promote the peaceful use of space, develop space systems at the national level through investment in
              human capital development, leveraging the space industry for sustainable future, supporting research and
              development, drive innovations, enhancing space outreach, and developing of reliable, responsive and
              viable economical solutions to serve the national objectives.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold">Egyptian Space Agency Quality Policy</h2>
            <div className="space-y-4">
              <p>
                • The Egyptian Space Agency (EgSA) is an Egyptian public economic authority that reports to the
                President of the Arab Republic of Egypt. It was established by Law No. 3 of 2018. It has a legal
                personality and enjoys technical, financial, and administrative independence. Its headquarters are in
                Cairo, and it aims to create and transfer space science and technology, localize and develop it, and
                possess the capabilities to build satellites and launch them from Egyptian territory that will serve the
                Egyptian strategy in development areas and achieve national security.
              </p>
              <p>
                • EgSA aims to the peaceful usage of space, develop space systems at the national level by investing in
                capacity building, enhancing the space industry for a sustainable future, supporting research
                development and innovations, promoting space awareness. Also, seeks to develop reliable, responsive and
                viable economic solutions to serve the objectives nationalism.
              </p>
              <p>
                • EgSA is committed to invest the latest technology and means to achieve the appropriate climate for
                workers to produce safe and high quality products and services. This includes training programs for
                workers supported by experience gained and technology transfer.
              </p>
              <p>
                • EgSA is committed to create and implement an Aerospace Quality management system (AQMS) using
                risk-based thinking concept, and to achieve sustainable development in order to meet the requirements of
                AS9100:2016, customers and legal requirements related to the business.
              </p>
              <p>
                • AQMS and objectives are reviewed periodically to ensure the effectiveness of the system’s
                implementation and the ability of the EgSA to achieve the goals and take appropriate measures for
                continual improvement.
              </p>
              <p>
                • EgSA is committed to communicate the policy to all relevant interested parties, raising awareness of
                it and periodicaly reviewed during management review meeting.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}


