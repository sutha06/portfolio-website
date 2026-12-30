import Navbar from "../components/NavBar";
import transition from "../components/Transition";
import "./Projects.css";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "Modern, animated portfolio website showcasing my skills and experience",
    link: "https://github.com/sutha06/portfolio-website",
  },
  {
    title: "NFC Business Card",
    description:
      "A digital business card accessed via NFC I built from scratch",
    link: "https://github.com/sutha06/nfc-business-card",
  },
  {
    title: "Legal Lens",
    description:
      "Hackathon winner: AI-powered legal document analyzer that simplifies complex legal text",
    link: "https://github.com/aleksbrsc/Legal-Lens",
  },
  {
    title: "FoodFinder App",
    description: "Mobile app to help users to discover nearby restaurants",
    link: "https://github.com/kasperFlo/FoodFinderApp",
  },
  {
    title: "PicPick",
    description:
      "Hackathon project: visual shopping interface for multiple online commerce platforms",
    link: "https://github.com/kasperFlo/PicPick",
  },
  {
    title: "Password Generator",
    description:
      "A password generator that generates strong and secure passwords",
    link: "https://github.com/sutha06/password-generator",
  },
  {
    title: "WiFi Analyzer",
    description:
      "Arduino-based WiFi network analyzer for signal strength monitoring and network diagnostics",
    link: "https://github.com/sutha06/Wifi-Analyzer",
  },
];

const Projects = () => {
  return (
    <div className="page">
      <Navbar showHome={true} />

      <section className="projects-section">
        <h1 className="projects-title">My Projects</h1>

        {projects.map((project) => (
          <div className="project-item" key={project.title}>
            <div className="project-text">
              <h2 className="project-title">{project.title}</h2>
              <p className="project-description">{project.description}</p>
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
              aria-label={`View Project: ${project.title}`}
            >
              View Project
              <span className="arrow">→</span>
            </a>
          </div>
        ))}
      </section>
    </div>
  );
};

export default transition(Projects);
