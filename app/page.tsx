import LoadingScreen from "@/components/loading-screen";
import GlassNavbar from "@/components/glass-navbar";
import CustomCursor from "@/components/custom-cursor";
import HeroSection from "@/components/hero-section";
import SectionDivider from "@/components/section-divider";
import AboutSection from "@/components/about-section";
import ProjectSection from "@/components/project-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <GlassNavbar />
      <CustomCursor />
      <main>
        <HeroSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <ProjectSection />
        <SectionDivider />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
