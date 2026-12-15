import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SectionShellProps extends HTMLAttributes<HTMLElement> {
  id: string;
  /** Numbered label shown in the left column, e.g. "01 About". */
  label: string;
}

/**
 * Shared editorial layout for the homepage sections below the hero:
 * a thin rule on top, a small monospace label on the left, content on the right.
 */
export const SectionShell = forwardRef<HTMLElement, SectionShellProps>(
  ({ id, label, className, children, ...props }, ref) => (
    <section
      ref={ref}
      id={id}
      className={cn(
        "relative mx-auto max-w-[1240px] px-6 md:px-12 py-20 md:py-24 border-t border-border",
        "grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10",
        className
      )}
      {...props}
    >
      <p className="font-mono text-[0.8125rem] text-muted-foreground md:pt-1.5">{label}</p>
      <div className="md:col-span-3 min-w-0">{children}</div>
    </section>
  )
);
SectionShell.displayName = "SectionShell";

/** Small monospace label used for metadata (dates, stacks, field names). */
export const monoLabel = "font-mono text-[0.8125rem] text-muted-foreground";
