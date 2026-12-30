import { useEffect, useRef, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ScrollReveal.css";

gsap.registerPlugin(ScrollTrigger);

const ScrollReveal = ({
  children,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 0,
  blurStrength = 4,
  end = "top center+=30%",
}) => {
  const containerRef = useRef(null);

  const splitText = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    return text.split(/(\s+)/).map((word, index) =>
      /^\s+$/.test(word) ? (
        word
      ) : (
        <span className="word" key={index}>
          {word}
        </span>
      )
    );
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Blur is expensive to redraw and makes phones stutter, and finger
    // scrolling needs a quicker follow than the mouse wheel does
    const isTouch = window.matchMedia("(hover: none)").matches;
    const blur = enableBlur && !isTouch;

    const ctx = gsap.context(() => {
      const scrollTrigger = {
        trigger: el,
        start: "top bottom",
        end,
        scrub: isTouch ? 0.6 : 3,
      };

      gsap.fromTo(
        el,
        { transformOrigin: "0% 50%", rotate: baseRotation, y: 50 },
        { ease: "none", rotate: 0, y: 0, scrollTrigger: { ...scrollTrigger } }
      );

      gsap.fromTo(
        el.querySelectorAll(".word"),
        {
          opacity: baseOpacity,
          y: 20,
          ...(blur && { filter: `blur(${blurStrength}px)` }),
        },
        {
          ease: "none",
          opacity: 1,
          y: 0,
          ...(blur && { filter: "blur(0px)" }),
          stagger: 0.05,
          scrollTrigger: { ...scrollTrigger },
        }
      );
    }, el);

    // Only cleans up this line's animations, not every one on the page
    return () => ctx.revert();
  }, [enableBlur, baseRotation, baseOpacity, end, blurStrength]);

  return (
    <div ref={containerRef} className="scroll-reveal">
      {splitText}
    </div>
  );
};

export default ScrollReveal;
