import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PortfolioGrid from "@/components/PortfolioGrid";
import About from "@/components/About";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { WavyBackground } from "@/components/ui/wavy-background";

const SectionDivider = () => (
  <div className="w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent max-w-[95%] mx-auto" />
);

export default function Home() {
  return (
    <main className="min-h-screen relative">
      {/* Fixed Background */}
      <WavyBackground
        className="hidden"
        containerClassName="fixed inset-0 z-0 h-screen w-full"
        colors={["#ffffff", "#f0f0f0", "#e1e1e1"]}
        waveWidth={50}
        backgroundFill="black"
        blur={10}
        speed="fast"
        waveOpacity={0.5}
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
