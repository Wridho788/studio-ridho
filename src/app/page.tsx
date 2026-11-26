import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import MarqueeBand from "@/components/site/MarqueeBand";
import {
  AboutSection,
  ConceptsSection,
  ContactSection,
  FAQSection,
  HeroSection,
  ProcessSection,
  SelectedWorkSection,
  ServicesSection,
  WhySection,
} from "@/components/site/HomeSections";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <MarqueeBand />
        <ServicesSection />
        <SelectedWorkSection />
        <ConceptsSection />
        <WhySection />
        <ProcessSection />
        <AboutSection />
        <FAQSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
