import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaChevronRight,
  FaEnvelope,
  FaFileLines,
  FaGithub,
  FaLinkedinIn,
  FaPhone,
} from "react-icons/fa6";
import transition from "../components/Transition";
import { EMAIL, PHONE_HREF, GITHUB, LINKEDIN, RESUME } from "../links";
import "./Card.css";

const newTab = { target: "_blank", rel: "noopener noreferrer" };

const RowContent = ({ icon, color, label }) => (
  <>
    <span className={`card-row-icon card-row-icon--${color}`}>{icon}</span>
    <span className="card-row-label">{label}</span>
    <FaChevronRight className="card-row-arrow" />
  </>
);

// The page the NFC business card opens: sutha.tech/card
const Card = () => {
  return (
    <div className="card-page">
      <main className="card-container">
        <div className="card-photo">
          <img src="/images/card-photo.webp" alt="Suthakaran Siva" />
        </div>

        <div className="card-info">
          <h1>Suthakaran Siva</h1>
          <p className="card-job">Linux System Administration</p>
          <p className="card-location">Toronto, Ontario, Canada</p>
        </div>

        <div className="card-actions">
          <a href={LINKEDIN} {...newTab} className="card-action--linkedin">
            <FaLinkedinIn />
            LinkedIn
          </a>
          <a href={RESUME} {...newTab} className="card-action--resume">
            <FaFileLines />
            View Resume
          </a>
        </div>

        <section className="card-bio">
          <h2>Bio</h2>
          <p>
            I'm Sutha, a Computer Science student passionate about System
            Administration. With a strong foundation in networking, operating
            systems, and cloud technologies, I'm actively seeking entry-level or
            internship opportunities where I can apply my technical skills,
            solve real-world problems, and contribute to impactful projects.
          </p>
        </section>

        <nav className="card-links">
          <a href={`mailto:${EMAIL}`} className="card-row">
            <RowContent icon={<FaEnvelope />} color="email" label="Email" />
          </a>
          <a href={PHONE_HREF} className="card-row">
            <RowContent icon={<FaPhone />} color="phone" label="Phone" />
          </a>
          <a href={GITHUB} {...newTab} className="card-row">
            <RowContent icon={<FaGithub />} color="github" label="GitHub" />
          </a>
          <Link to="/" className="card-row">
            <RowContent
              icon={<FaBriefcase />}
              color="portfolio"
              label="Portfolio"
            />
          </Link>
        </nav>
      </main>
    </div>
  );
};

export default transition(Card);
