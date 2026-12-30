import { motion } from "framer-motion";
import Navbar from "../components/NavBar";
import transition from "../components/Transition";
import {
  EMAIL,
  PHONE,
  PHONE_HREF,
  GITHUB,
  LINKEDIN,
  TRYHACKME,
} from "../links";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="page">
      <Navbar showHome={true} />

      <div className="contact-layout">
        {/* LEFT SIDE - Thank You Message */}
        <div className="contact-message">
          <h1 className="contact-title">
            THANK
            <br />
            YOU
          </h1>

          <p className="contact-text">
            For taking the time to learn more about me,{" "}
            <br className="wide-only" />
            wanna know more? Contact me through the{" "}
            <br className="wide-only" />
            links provided
          </p>

          <div className="contact-details">
            <p>
              <span>Email: </span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p>
              <span>Phone: </span>
              <a href={PHONE_HREF}>{PHONE}</a>
            </p>
          </div>
        </div>

        {/* RIGHT SIDE - Social Links */}
        <div className="contact-socials">
          <FlipLink href={GITHUB}>GITHUB</FlipLink>
          <FlipLink href={LINKEDIN}>LINKEDIN</FlipLink>
          <FlipLink href={TRYHACKME}>TRYHACKME</FlipLink>
        </div>
      </div>
    </div>
  );
};

const DURATION = 0.25;
const STAGGER = 0.025;

const FlipLink = ({ children, href }) => {
  const letters = (from, to) =>
    children.split("").map((letter, i) => (
      <motion.span
        key={i}
        className="flip-letter"
        variants={{ initial: { y: from }, hovered: { y: to } }}
        transition={{
          duration: DURATION,
          ease: "easeInOut",
          delay: STAGGER * i,
        }}
      >
        {letter}
      </motion.span>
    ));

  return (
    <motion.a
      className="flip-link"
      initial="initial"
      whileHover="hovered"
      whileTap="hovered"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={children}
    >
      <span className="flip-row">{letters(0, "-100%")}</span>
      <span className="flip-row flip-row--under">{letters("100%", 0)}</span>
    </motion.a>
  );
};

export default transition(Contact);
