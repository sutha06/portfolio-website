import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Navbar from "../components/NavBar";
import transition from "../components/Transition";
import DotExpandButton from "../components/DotExpandButton";
import { glideToTop } from "../lib/smoothScroll";
import { RESUME } from "../links";
import "./About.css";

const certifications = [
  {
    title: "Google IT Support Professional Certificate",
    image: "/images/GCC_badge_IT_Support.png",
    status: "Completed",
    date: "September 2025",
    credentialUrl:
      "https://www.credly.com/badges/4d010022-c90b-42df-81f8-05876d7c3176/public_url",
  },
  {
    title: "CompTIA Security+ Certificate",
    image: "/images/security.png",
    status: "Completed",
    date: "November 2025",
    credentialUrl:
      "https://www.credly.com/badges/4ccc6ee2-e1e4-48be-8b60-9523043721ac/public_url",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    image: "/images/awsccp.png",
    status: "Completed",
    date: "December 2025",
    credentialUrl:
      "https://www.credly.com/badges/d4390f6d-0281-4d46-bba9-3df94f129464/public_url",
  },
  {
    title: "CompTIA Network+ Certificate",
    image: "/images/network.png",
    status: "Completed",
    date: "November 2026",
    credentialUrl:
      "https://www.credly.com/badges/fda3fde1-d697-4423-94df-fecbf088b239/public_url",
  },
  {
    title: "SC-300: Microsoft Identity and Access Administrator",
    image: "/images/sc300.svg",
    status: "In Progress",
    date: "Expected January 2027",
    credentialUrl: null,
  },
  {
    title: "RedHat Certified System Administrator (RHCSA) Certificate",
    image: "/images/redhat.png",
    status: "In Progress",
    date: "Expected April 2027",
    credentialUrl: null,
  },
];

const About = () => {
  return (
    <div className="page">
      <Navbar showHome={true} />

      {/* Fixed on the left on wide screens, on top on narrow ones */}
      <div className="about-photo">
        <img
          src="/images/me.webp"
          srcSet="/images/me-900.webp 900w, /images/me.webp 1600w"
          sizes="(max-width: 900px) 100vw, 50vw"
          alt="Suthakaran Siva"
        />
      </div>

      <div className="about-content">
        <div className="about-intro">
          <p className="about-label">ABOUT ME</p>

          <h1 className="about-title">
            SUTHAKARAN
            <br />
            SIVA
          </h1>

          <p className="about-description">
            I am seeking a role in IT Support / System Administration where I can
            use my skills to solve real problems and keep systems running
            smoothly. My strong foundational interest covers networking,
            operating systems, configuration management, and cloud technologies.
            I enjoy working with new technologies and am eager to keep growing
            within a professional environment.
          </p>

          <DotExpandButton href={RESUME} text="View Resume" />
        </div>

        <CertificationsCarousel />
      </div>
    </div>
  );
};

const CertificationsCarousel = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  return (
    <div className="certs">
      <h2 className="cert-title">CERTIFICATIONS</h2>

      <div className="cert-list" ref={ref}>
        {certifications.map((cert, index) => (
          <CertificationCard
            key={cert.title}
            scrollYProgress={scrollYProgress}
            position={index + 1}
            numItems={certifications.length}
            {...cert}
          />
        ))}
      </div>

      <button type="button" className="scroll-up" onClick={glideToTop}>
        Scroll Up
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 19V5M5 12l7-7 7 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
};

const CertificationCard = ({
  scrollYProgress,
  position,
  numItems,
  title,
  image,
  status,
  date,
  credentialUrl,
}) => {
  const stepSize = 1 / numItems;
  const end = stepSize * position;
  const start = end - stepSize;

  const opacity = useTransform(scrollYProgress, [start, end], [1, 0]);
  const scale = useTransform(scrollYProgress, [start, end], [1, 0.75]);

  return (
    <motion.div className="cert-card" style={{ opacity, scale }}>
      <img className="cert-image" src={image} alt="" />
      <h3 className="cert-card-title">{title}</h3>
      <div className="cert-details">
        <span
          className={`cert-status ${
            status === "Completed" ? "cert-status--done" : ""
          }`}
        >
          {status}
        </span>
        <span>{date}</span>
        {credentialUrl && (
          <a
            className="cert-credential"
            href={credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Credential
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default transition(About);
