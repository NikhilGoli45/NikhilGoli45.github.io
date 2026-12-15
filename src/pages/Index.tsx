import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { scrollToSection } from "@/utils/scrollToSection";

const Index = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const hash = location.hash.replace("#", "");
    const savedY = sessionStorage.getItem("projectsScrollY");

    // Coming back from a project page: restore where the visitor was in the
    // project list. This takes priority over hash-based scroll.
    if (navigationType === "POP" && savedY !== null) {
      sessionStorage.removeItem("projectsScrollY");
      requestAnimationFrame(() => {
        window.scrollTo({ top: Number(savedY), behavior: "instant" });
      });
      return;
    }

    if (hash) {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        requestAnimationFrame(() => {
          scrollToSection(hash);
        });
      });
    }
  }, [location, navigationType]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
