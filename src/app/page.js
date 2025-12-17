import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PortfolioGrid from "@/components/PortfolioGrid";
import About from "@/components/About";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { SmokeBackground } from "@/components/ui/smoke-background";

const SectionDivider = () => (
  <div className="w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent max-w-[95%] mx-auto" />
);

export default function Home() {
  return (
    <main className="min-h-screen relative">
      {/* Fixed Background */}
      <SmokeBackground
        className="hidden"
        containerClassName="fixed inset-0 z-0 h-screen w-full"
      />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />

        {/* Hero - Transparent to show waves */}
        <Hero />

        {/* Middle Sections - Opaque to hide waves */}
        <div className="bg-black relative">

          <PortfolioGrid />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Process />
          <SectionDivider />
          <Services />
          <SectionDivider />
          <Testimonials />
          <SectionDivider />
          <FAQ />

        </div>

        {/* Footer - Transparent to show waves again */}
        <Footer />
      </div>
    </main>
  );
}
