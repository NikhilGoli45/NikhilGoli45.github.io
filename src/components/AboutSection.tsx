import { SectionShell, monoLabel } from "@/components/SectionShell";
import { useGSAPReveal } from "@/hooks/useGSAPReveal";

const AboutSection = () => {
  const sectionRef = useGSAPReveal(0.08) as React.RefObject<HTMLElement>;

  return (
    <SectionShell ref={sectionRef} id="about" label="01 About">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 flex flex-col gap-5 max-w-[62ch]">
          <p className="gsap-reveal font-serif text-[1.75rem] md:text-[2.125rem] leading-tight text-foreground">
            I build high-performance systems — from OS kernels and trading platforms to full-stack web apps and ML models.
          </p>
          <p className="gsap-reveal font-sans text-base md:text-lg text-foreground/80 leading-relaxed">
            I'm a recent graduate from the University of Michigan working as a software engineer at Applied Intuition
            with a passion for solving complex problems, moving quickly, and continuously learning.
          </p>
          <p className="gsap-reveal font-sans text-base md:text-lg text-foreground/80 leading-relaxed">
            When I'm not coding, you can find me playing soccer, working out, or taking pictures.
          </p>
        </div>

        <div className="gsap-reveal flex flex-col gap-5">
          <div className="relative overflow-hidden border border-border" style={{ aspectRatio: "4/5" }}>
            <img
              src="/Headshot.jpg"
              alt="Nikhil Goli"
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className={monoLabel}>Education</p>
              <p className="mt-1 text-foreground">B.S. Computer Science</p>
              <p className="text-foreground/80">University of Michigan, 2022–2026</p>
            </div>
            <div>
              <p className={monoLabel}>Location</p>
              <p className="mt-1 text-foreground">Sunnyvale, CA</p>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
};

export default AboutSection;
