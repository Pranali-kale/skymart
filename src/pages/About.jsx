import Navbar from "../components/Navbar";
import AboutHero from "../components/AboutHero";
import AboutStats from "../components/AboutStats";
import StorySection from "../components/StorySection";
import ValuesSection from "../components/ValuesSection";
import TeamSection from "../components/TeamSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

function About() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">

      <Navbar />

      <AboutHero />

      <AboutStats />

      <StorySection />

      <ValuesSection />

      <TeamSection />

      <CTASection />

      <Footer />

    </div>
  );
}

export default About;