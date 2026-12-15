import type Lenis from "@studio-freight/lenis";

// The active Lenis instance, so programmatic scrolls can go through it.
// A native window.scrollTo is overridden by Lenis while it is animating.
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}
