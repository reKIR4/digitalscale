import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import LevelsAndSubjects from "@/components/sections/LevelsAndSubjects";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Professors from "@/components/sections/Professors";
import Pricing from "@/components/sections/Pricing";
import ExamCalendar from "@/components/sections/ExamCalendar";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import ContactRegistration from "@/components/sections/ContactRegistration";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col w-full overflow-x-hidden pt-20">
      <Navbar />
      <Hero />
      <LevelsAndSubjects />
      <HowItWorks />
      <WhyChooseUs />
      <Professors />
      <Pricing />
      <ExamCalendar />
      <Testimonials />
      <FAQ />
      <ContactRegistration />
      <Footer />
    </main>
  );
}
