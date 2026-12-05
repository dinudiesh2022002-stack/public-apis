import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ServiceNavigation } from "@/components/ServiceNavigation";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { PatientExperience } from "@/components/PatientExperience";
import { AppointmentSection } from "@/components/AppointmentSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <ServiceNavigation />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUs />
        <PatientExperience />
        <AppointmentSection />
        <LocationSection />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
