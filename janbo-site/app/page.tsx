import CustomCursor from "@/components/CustomCursor";
import StarfieldBackground from "@/components/StarfieldBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatIsVibeCoding from "@/components/WhatIsVibeCoding";
import Showcase from "@/components/Showcase";
import ArticlesSection from "@/components/ArticlesSection";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative" style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <CustomCursor />
      <StarfieldBackground />

      {/* All content sits above the starfield */}
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <Hero />
        <WhatIsVibeCoding />
        <Showcase />
        <ArticlesSection />
        <About />
        <Footer />
      </div>
    </main>
  );
}
