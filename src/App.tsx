import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "./lib/utils";
import Hero from "./components/Hero";
import DogGallery from "./components/DogGallery";
import VolunteerBooking from "./components/VolunteerBooking";
import GuideStepper from "./components/GuideStepper";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-shelter-cream overflow-hidden bg-grain">
      <Navbar isScrolled={isScrolled} />
      
      <main>
        <section id="hero">
          <Hero />
        </section>

        <section id="gallery" className="py-24 sm:py-32 bg-white/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <DogGallery />
          </div>
        </section>

        <section id="booking" className="py-24 sm:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <VolunteerBooking />
          </div>
        </section>

        <section id="guide" className="py-24 sm:py-32 bg-shelter-green/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <GuideStepper />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
