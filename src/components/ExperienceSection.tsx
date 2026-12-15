import { SectionShell, monoLabel } from "@/components/SectionShell";
import { useGSAPReveal } from "@/hooks/useGSAPReveal";
import { cn } from "@/lib/utils";

const experiences = [
  {
    title: "Software Engineering",
    company: "Applied Intuition",
    period: "August 2026 – Present",
    achievements: [
      "Building the next generation of high-performance software for autonomous vehicles",
    ],
    skills: ["TBA (Coming Soon)"],
  },
  {
    title: "Software Engineering Intern",
    company: "a0.dev (YC W25)",
    period: "Jul 2025 – Aug 2025",
    achievements: [
      "Enabled AI agents to detect and resolve errors without manual prompts by automatically ingesting and analyzing build and runtime logs, reducing API calls by 15% and preserving users' daily request limits",
      "Identified synchronous localStorage calls as a bottleneck via Chrome DevTools, then leveraged IndexedDB's async APIs to cut main-thread blocking from 1000ms to 300ms (70%) and boost overall site performance by 30%",
    ],
    skills: ["TypeScript", "React", "Next.js", "Chrome DevTools", "Mastra", "AWS"],
  },
  {
    title: "Applied AI Engineering Intern",
    company: "Swept AI",
    period: "May 2025 – Jun 2025",
    achievements: [
      "Built a multi-agent research system with dynamic workflows, allowing a single query to generate multiple structured reports, increasing throughput 4–5× and eliminating the need for manual re-prompting",
      "Optimized a memory-aware RAG pipeline by asynchronously precomputing context for background relevance scoring and embedding retrieval, reducing first-token latency by ~60% in large conversations",
    ],
    skills: ["Python", "LangChain", "LangGraph", "Ollama", "RAG"],
  },
  {
    title: "Technical Strategy Intern",
    company: "Mercedes-Benz Financial Services",
    period: "May 2024 – Aug 2024",
    achievements: [
      "Developed a PoC for an ML-based risk evaluation system using PyTorch to categorize customers based on their likelihood to default, defining input parameters, evaluation metrics, and deployment considerations",
      "Used Jira to collaborate with engineering teams under an Agile framework, translating business needs into technical requirements, and presented proposal to 80+ stakeholders ensuring cross-functional alignment",
    ],
    skills: ["Python", "NumPy", "Pandas", "PyTorch", "Jira"],
  },
  {
    title: "Head of Operations",
    company: "Traders at Michigan",
    period: "Aug 2023 – Present",
    achievements: [
      "Hosted nation's largest collegiate poker tournament with 14+ industry sponsors, including Jane Street, Citadel, and Optiver",
      "Developed Wager Wars and Zinger's, trading-related games played by over 100 traders at the UMich Trading Competition",
      "Grew club membership to 50+ members in just one year",
    ],
    skills: ["Python", "Django", "TypeScript", "React", "C++", "uWebSockets", "Redis", "PostgreSQL", "AWS"],
  },
  {
    title: "Senior Consultant, Project Manager",
    company: "BOND Consulting Group",
    period: "Jan 2023 – Dec 2024",
    achievements: [
      "Analyzed over 2,000,000 points of sales data from a regional food retailer using Excel and Python to create a price-sensitive demand forecasting model, resulting in a $400,000+ increase in projected profits",
      "Evaluated 625 potential locations within Detroit using Pandas and identified the 25 most profitable street corners for a bikeshare station expansion",
    ],
    skills: ["Python", "Pandas"],
  },
];

const startYear = (period: string) => period.match(/\d{4}/)?.[0] ?? "";

const ExperienceSection = () => {
  const sectionRef = useGSAPReveal(0.08) as React.RefObject<HTMLElement>;

  return (
    <SectionShell ref={sectionRef} id="experience" label="02 Experience">
      <ol>
        {experiences.map((exp, i) => {
          const isCurrent = i === 0;
          const isFirst = i === 0;
          const isLast = i === experiences.length - 1;
          const year = startYear(exp.period);
          // Show each start year once, on the first entry that begins in it.
          const showYear = i === 0 || startYear(experiences[i - 1].period) !== year;
          const skills = exp.skills.filter((s) => !s.startsWith("TBA"));

          return (
            <li
              key={exp.company}
              className="timeline-entry gsap-reveal grid grid-cols-[20px_minmax(0,1fr)] md:grid-cols-[76px_24px_minmax(0,1fr)] gap-x-4 md:gap-x-[22px]"
            >
              <p
                aria-hidden={!showYear}
                className="hidden md:block pt-1 text-right font-serif italic text-[1.875rem] leading-none text-muted-foreground"
              >
                {showYear ? year : ""}
              </p>

              {/* Rail and node */}
              <div aria-hidden className="relative">
                <span
                  className={cn(
                    "absolute left-1/2 w-px -translate-x-1/2 bg-[#2a2d36]",
                    isFirst ? "top-3" : "top-0",
                    isLast ? "h-3" : "bottom-0"
                  )}
                />
                <span
                  className={cn(
                    "timeline-dot absolute left-1/2 top-3 h-[11px] w-[11px] -ml-[5.5px] rounded-full border",
                    isCurrent ? "border-highlight bg-highlight" : "border-[#5a5d66] bg-background"
                  )}
                />
                {isCurrent && (
                  <span className="timeline-ping absolute left-1/2 top-3 h-[11px] w-[11px] -ml-[5.5px] rounded-full bg-highlight" />
                )}
              </div>

              <div className={cn("pt-1.5", isLast ? "pb-0" : "pb-14")}>
                <p
                  className={cn(
                    "font-mono text-xs uppercase tracking-[0.1em]",
                    isCurrent ? "text-highlight" : "text-muted-foreground"
                  )}
                >
                  {exp.period}
                </p>
                <h3 className="timeline-company mt-2.5 font-serif text-[2rem] font-normal leading-tight text-foreground">
                  {exp.company}
                </h3>
                <p className="mt-1 font-serif italic text-[1.375rem] text-foreground/80">{exp.title}</p>
                <ul className="mt-3 space-y-2 max-w-[66ch]">
                  {exp.achievements.map((a, j) => (
                    <li key={j} className="font-sans text-base text-foreground/80 leading-relaxed">
                      {a}
                    </li>
                  ))}
                </ul>
                {skills.length > 0 && (
                  <p className={cn(monoLabel, "mt-3")}>{skills.join(" · ")}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </SectionShell>
  );
};

export default ExperienceSection;
