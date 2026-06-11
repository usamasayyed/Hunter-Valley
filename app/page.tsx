import HeroSection from "@/app/Components/heroSection";
import AboutSection from "@/app/Components/about";
import FeaturesSection from "@/app/Components/FeaturesSection";
import ProgramsSection from "@/app/Components/ProgramsSection";
import LaunchSection from "@/app/Components/LunchSection";
import FacilitiesSection from "@/app/Components/FacilitiesSection";
import FooterSection from "@/app/Components/FooterSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <ProgramsSection />
       <LaunchSection />
       <FacilitiesSection />
       <FooterSection />
    </>
  );
}