import { SectionShell, monoLabel } from "@/components/SectionShell";
import { useGSAPReveal } from "@/hooks/useGSAPReveal";
import { cn } from "@/lib/utils";

const education = {
  university: "University of Michigan",
  degree: "Bachelor of Science in Computer Science, Minor in Mathematics",
  duration: "2022 - 2026",
  gpa: "3.97 / 4.0",
  courses: [
    {
      title: "Computer Science",
      items: [
        "Data Structures and Algorithms",
        "Discrete Mathematics",
        "Computer Organization",
        "Operating Systems",
        "Machine Learning",
        "Software Engineering",
      ],
    },
    {
      title: "Mathematics",
      items: [
        "Calculus I, II & III",
        "Linear Algebra",
        "Honors Differential Equations",
        "Probability",
        "Mathematics of Finance",
        "Real Analysis",
      ],
    },
  ],
};

const EducationSection = () => {
  const sectionRef = useGSAPReveal(0.08) as React.RefObject<HTMLElement>;

  return (
    <SectionShell ref={sectionRef} id="education" label="05 Education">
      <div className="gsap-reveal">
        <h2 className="font-serif text-[2.5rem] md:text-[3.25rem] font-normal leading-[1.05] text-foreground">
          {education.university}
        </h2>
        <p className="mt-3 font-sans text-base md:text-lg text-foreground/80">{education.degree}</p>
        <p className={cn(monoLabel, "mt-2")}>
          {education.duration} · GPA {education.gpa}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-10">
        {education.courses.map((category) => (
          <div key={category.title} className="gsap-reveal">
            <h3 className="mb-2.5 font-serif italic text-[1.625rem] font-normal leading-tight text-foreground">
              {category.title}
            </h3>
            <ul className="space-y-1">
              {category.items.map((course) => (
                <li key={course} className="font-sans text-base text-foreground/80">
                  {course}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
};

export default EducationSection;
