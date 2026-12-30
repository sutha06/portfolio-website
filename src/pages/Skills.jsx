import { useState, useEffect } from "react";
import Navbar from "../components/NavBar";
import transition from "../components/Transition";
import ScrollReveal from "../components/ScrollReveal";
import "./Skills.css";

const skillGroups = [
  {
    category: "System Administration",
    skills: [
      "Active Directory",
      "User Management",
      "Cloud Resource Management",
      "Permission Management",
      "Disaster Recovery",
    ],
  },
  {
    category: "Cloud & Virtualization",
    skills: [
      "Cloud Hosting",
      "Virtualization",
      "Cloud Storage & Backup",
    ],
  },
  {
    category: "Automation & Scripting",
    skills: [
      "Batch & Shell Scripting",
      "Task Scheduling",
      "System Health Monitoring",
    ],
  },
  {
    category: "Networking & Security",
    skills: [
      "Network Topology Design",
      "IP Addressing & Subnetting",
      "Router Configuration",
      "DHCP & DNS Management",
      "WiFi Network Deployment",
      "Wireless Security (WPA2)",
      "Network Analysis",
      "Security Case Studies",
    ],
  },
  {
    category: "Monitoring & Management Tools",
    skills: [
      "Log Analysis",
      "Remote Management",
      "Software Deployment",
      "Ticket Management",
    ],
  },
  {
    category: "Help Desk & Support",
    skills: [
      "Technical Troubleshooting",
      "Ticket Resolution",
      "Ticketing Systems",
      "Technical Documentation",
      "AI-Assisted Support",
    ],
  },
];

const Skills = () => {
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    // Fade the scroll indicator out once the user has scrolled down 100px
    const handleScroll = () => setShowScrollIndicator(window.scrollY <= 100);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="page">
      <Navbar showHome={true} />

      <div className="skills-hero">
        <h1 className="skills-title">MY SKILLS</h1>
        <p className="skills-subtitle">
          A collection of technologies and tools I've mastered throughout my
          journey as a Systems Administrator
        </p>

        <div
          className="scroll-indicator"
          style={{ opacity: showScrollIndicator ? 1 : 0 }}
          aria-hidden="true"
        >
          <span>SCROLL</span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="skills-list-section">
        {skillGroups.map(({ category, skills }) => (
          <section className="skill-group" key={category}>
            <h2 className="category-title">{category}</h2>

            {skills.map((name) => (
              <div key={name}>
                <div className="skill-item">
                  <ScrollReveal
                    baseOpacity={0.1}
                    enableBlur={true}
                    baseRotation={3}
                    blurStrength={8}
                  >
                    {name}
                  </ScrollReveal>
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
};

export default transition(Skills);
