import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// One smooth-scroll instance for the whole site. GSAP drives it, so the
// scroll position and the scroll animations always update in the same frame.
const lenis = new Lenis({
  duration: 4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
});

lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// Every page starts at the top; don't let the browser restore an old position.
window.history.scrollRestoration = "manual";

export const jumpToTop = () => {
  lenis.resize();
  lenis.scrollTo(0, { immediate: true, force: true });
};

export const glideToTop = () => lenis.scrollTo(0, { duration: 2 });
