export const NAV_OFFSET = 80;

export function getSectionScrollTop(sectionId: string): number | null {
  const element = document.getElementById(sectionId);
  if (!element) return null;

  return element.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
}

export function scrollToSection(sectionId: string, behavior: ScrollBehavior = "smooth") {
  const top = getSectionScrollTop(sectionId);
  if (top === null) return;
  window.scrollTo({ top, behavior });
}
