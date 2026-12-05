import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import Features from "../Components/Features";
import HowItWorks from "../Components/HowItWorks";
import Testimonials from "../Components/Testimonials";
import Pricing from "../Components/Pricing";
import CTA from "../Components/CTA";
import Footer from "../Components/Footer";

export default function Landing() {
  return (
    <div className="home-theme min-h-screen flex flex-col bg-[var(--ds-bg-canvas)] text-[var(--ds-text-primary)] antialiased">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
