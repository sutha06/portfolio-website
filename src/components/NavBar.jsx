import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GITHUB, LABEX, LINKEDIN } from "../links";
import "./NavBar.css";

function Navbar({ showLinks = true, showHome = false }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`navbar ${showHome ? "navbar--inner" : ""} ${
        scrolled ? "navbar--scrolled" : ""
      }`}
    >
      <div className="navbar-logo">
        {showHome ? (
          <Link to="/" className="home-link">
            HOME
          </Link>
        ) : (
          <Link to="/">
            <img src="/images/logo.png" alt="Logo" />
          </Link>
        )}
      </div>

      {showLinks && !showHome && (
        <div className="navbar-links">
          {[
            ["GITHUB", GITHUB],
            ["LABEX", LABEX],
            ["LINKEDIN", LINKEDIN],
          ].map(([name, href]) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              {name}
            </a>
          ))}
        </div>
      )}

      <div className="navbar-copyright">
        {/* 2027 for now, then moves up by itself each new year */}
        <span>© / {Math.max(2027, new Date().getFullYear())}</span>
      </div>
    </nav>
  );
}

export default Navbar;
