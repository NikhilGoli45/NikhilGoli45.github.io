import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { monoLabel } from "@/components/SectionShell";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
}

interface TocEntry {
  id: string;
  text: string;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const ProjectPageWrapper = ({ children }: Props) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const bodyRef = useRef<HTMLElement>(null);
  const [toc, setToc] = useState<TocEntry[]>([]);

  const index = projects.findIndex((p) => p.id.toLowerCase() === id?.toLowerCase());
  const project = index >= 0 ? projects[index] : undefined;
  const next = index >= 0 ? projects[(index + 1) % projects.length] : undefined;

  useEffect(() => {
    // GSAP's pin cleanup from the home page schedules a rAF to remove its spacer,
    // which changes scroll offset after ScrollToTop already ran. One rAF here
    // fires after that cleanup rAF and reliably lands at the top.
    const raf = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(raf);
  }, [id]);

  useEffect(() => {
    // Build the "On this page" list from the page's own section headings.
    const root = bodyRef.current;
    if (!root) return;
    const entries: TocEntry[] = [];
    root.querySelectorAll<HTMLHeadingElement>("h2").forEach((h) => {
      const text = h.textContent?.trim() ?? "";
      if (!text) return;
      if (!h.id) h.id = slugify(text);
      entries.push({ id: h.id, text });
    });
    setToc(entries);
  }, [id]);

  const handleBack = () => {
    // If we have history to go back to, use it (position will be restored by Index.tsx)
    // Otherwise fall back to the projects hash route
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/#projects");
    }
  };

  const scrollToHeading = (headingId: string) => {
    const el = document.getElementById(headingId);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const backButton = (
    <button
      onClick={handleBack}
      className={cn(monoLabel, "back-link hover:text-foreground transition-colors")}
    >
      <span className="back-arrow" aria-hidden>
        ←
      </span>{" "}
      All projects
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="mx-auto max-w-[1240px] px-6 md:px-12 pt-28 md:pt-32 pb-24">
          {backButton}

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] gap-12 lg:gap-16">
            <aside className="page-rise lg:sticky lg:top-28 lg:self-start flex flex-col gap-7 text-[0.9375rem]">
              {project && (
                <div>
                  <p className={monoLabel}>Project</p>
                  <p className="mt-1 font-serif text-[1.75rem] leading-none text-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                </div>
              )}
              {project && project.technologies.length > 0 && (
                <div>
                  <p className={monoLabel}>Stack</p>
                  <p className="mt-1 text-foreground/90">{project.technologies.join(", ")}</p>
                </div>
              )}
              {project && (project.repoLink || project.demoLink) && (
                <div>
                  <p className={monoLabel}>Links</p>
                  <div className="mt-1 flex flex-col items-start gap-1">
                    {project.repoLink && (
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-grow text-foreground"
                      >
                        GitHub ↗
                      </a>
                    )}
                    {project.demoLink && (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-grow text-foreground"
                      >
                        Demo ↗
                      </a>
                    )}
                  </div>
                </div>
              )}
              {toc.length > 0 && (
                <div className="hidden lg:block">
                  <p className={cn(monoLabel, "mb-1.5")}>On this page</p>
                  <div className="flex flex-col items-start gap-1.5">
                    {toc.map((entry) => (
                      <button
                        key={entry.id}
                        onClick={() => scrollToHeading(entry.id)}
                        className="link-grow text-left text-foreground/90 hover:text-foreground"
                      >
                        {entry.text}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </aside>

            <article ref={bodyRef} className="project-body page-rise min-w-0 max-w-[70ch]">
              {children}

              <div className="mt-16 pt-7 border-t border-border flex flex-wrap justify-between gap-4">
                {backButton}
                {next && next.id !== project?.id && (
                  <Link to={`/projects/${next.id}`} className="link-grow font-sans text-foreground">
                    Next: {next.title} →
                  </Link>
                )}
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectPageWrapper;
