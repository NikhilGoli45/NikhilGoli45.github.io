import { SectionShell } from "@/components/SectionShell";
import { useGSAPReveal } from "@/hooks/useGSAPReveal";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "C++", "C", "JavaScript", "TypeScript", "Java", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React", "Node.js", "Next.js", "Express.js", "Django", "Flask", "Pandas", "NumPy", "Scikit-Learn", "PyTorch", "Matplotlib", "Boost", "uWebSockets"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "SQLite", "Redis", "Supabase"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git", "AWS", "GCP", "Docker", "Jira", "Jupyter", "Conda", "npm", "Render"],
  },
];

const SkillsSection = () => {
  const sectionRef = useGSAPReveal(0.08) as React.RefObject<HTMLElement>;

  return (
    <SectionShell ref={sectionRef} id="skills" label="04 Skills">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {skillCategories.map((category) => (
          <div key={category.title} className="gsap-reveal">
            <h3 className="mb-2.5 font-serif text-[1.75rem] font-normal leading-tight text-foreground">
              {category.title}
            </h3>
            <p className="font-sans text-base text-foreground/80 leading-relaxed">
              {category.skills.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
};

export default SkillsSection;
