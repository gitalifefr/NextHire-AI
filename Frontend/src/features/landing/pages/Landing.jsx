import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/layout/Footer";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import CTA from "../components/CTA";
import FAQ from "../components/FAQ";
import BackgroundBlobs from "../../../components/ui/BackgroundBlobs";

const Landing = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
       <BackgroundBlobs />
      <Navbar />

      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
};

export default Landing;