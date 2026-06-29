import SynergyHeroSection from "./components/hero";
import SynergyTwoPillarsSection from "./components/synergie_pilars";
import SynergyPillarSection from "./components/technologie";
import TechActionsEngagementSection from "./components/tech_actions";

export default function Page() {
  return (
    <>
      <SynergyHeroSection />
      <SynergyTwoPillarsSection />
      <SynergyPillarSection />
      <TechActionsEngagementSection />
    </>
  );
}