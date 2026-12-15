import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { SectionShell, monoLabel } from "@/components/SectionShell";
import { useGSAPReveal } from "@/hooks/useGSAPReveal";
import { cn } from "@/lib/utils";

const readyProjectIds = ["NFS", "OS", "WagerWars", "DogClassifier", "SOR", "ETF", "IMC", "SQL", "Forum", "NA"];

const ProjectsSection = () => {
  const sectionRef = useGSAPReveal(0.05) as React.RefObject<HTMLElement>;

  return (
    <SectionShell ref={sectionRef} id="projects" label="03 Projects">
      <ol>
        {projects.map((project, i) => {
          const to = readyProjectIds.includes(project.id)
            ? `/projects/${project.id}`
            : "/projects/not-ready";

          return (
            <li key={project.id} className="gsap-reveal">
              <Link
                to={to}
                onClick={() => sessionStorage.setItem("projectsScrollY", String(window.scrollY))}
                className="project-row grid grid-cols-[2.25rem_minmax(0,1fr)_1.5rem] md:grid-cols-[3rem_minmax(0,1fr)_2rem] gap-4 md:gap-5 py-6 md:py-7 border-b border-border text-foreground focus-visible:outline-none"
              >
                <span className={cn(monoLabel, "pt-2.5")}>{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="block font-serif text-[1.875rem] md:text-[2.25rem] leading-tight">
                    {project.title}
                  </span>
                  <span className="block mt-2 font-sans text-base text-foreground/80 leading-relaxed max-w-[66ch]">
                    {project.description}
                  </span>
                  <span className={cn(monoLabel, "row-nudge block mt-2.5")}>
                    {project.technologies.join(" · ")}
                  </span>
                </span>
                <span aria-hidden className="row-arrow pt-3 text-xl text-muted-foreground">
                  →
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </SectionShell>
  );
};

export default ProjectsSection;
