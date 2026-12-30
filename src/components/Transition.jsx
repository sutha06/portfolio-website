import { useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import { jumpToTop } from "../lib/smoothScroll";

const transition = (OgComponent) => {
  const TransitionComponent = () => {
    const [revealed, setRevealed] = useState(false);

    // Runs while the panel still covers the screen, so the jump is never seen
    useLayoutEffect(jumpToTop, []);

    return (
      <>
        <motion.div
          className="slide-in"
          initial={{ scaleY: 0, display: "none" }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1, display: "block" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="slide-out"
          style={{ display: revealed ? "none" : "block" }}
          onAnimationComplete={() => setRevealed(true)}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
        <OgComponent />
      </>
    );
  };

  TransitionComponent.displayName = `transition(${
    OgComponent.displayName || OgComponent.name || "Component"
  })`;

  return TransitionComponent;
};

export default transition;
