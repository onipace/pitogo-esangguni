import { getSanggunianMembers, getSiteConfig } from "@/lib/data/cms";
import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import AboutSection from "@/components/landing/about-section";
import LeadershipSection from "@/components/landing/leadership-section";
import PlatformSection from "@/components/landing/platform-section";
import OrdinanceLibrary from "@/components/landing/ordinance-library";
import ActivitiesSection from "@/components/landing/activities-section";
import MunicipalInfo from "@/components/landing/municipal-info";
import Footer from "@/components/landing/footer";
import LandingClientWrapper from "@/components/landing/landing-client-wrapper";

export default function Home() {
  const config = getSiteConfig();
  const members = getSanggunianMembers();

  return (
    <LandingClientWrapper>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <Hero tagline={config.tagline} />
        <AboutSection config={config} />
        <LeadershipSection members={members} />
        <PlatformSection />
        <OrdinanceLibrary />
        <ActivitiesSection />
        <MunicipalInfo config={config} />
        <Footer config={config} />
      </div>
    </LandingClientWrapper>
  );
}
