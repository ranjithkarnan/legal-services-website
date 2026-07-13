import React, { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { advocate } from "../data/site.js";
import Icon from "./Icon.jsx";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Practice Areas", "/practice-areas"],
  ["Resources", "/resources"],
  ["FAQ", "/faq"],
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className={`site-header ${isMenuOpen ? "menu-open" : ""}`}>
      <Link className="brand" to="/">
        <span className="brand-mark">
          <Icon name="scales" />
        </span>
        <span>
          <strong>{advocate.name}</strong>
          <small>{advocate.title}</small>
        </span>
      </Link>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsMenuOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className="nav-links" id="primary-navigation" aria-label="Primary navigation">
        {links.map(([label, to]) => (
          <NavLink key={to} to={to}>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions">
        <a
          className="header-contact-button"
          href={`tel:+91${advocate.phones[0]}`}
          aria-label={`Call Advocate M. Tamilselvan at +91 ${advocate.phones[0]}`}
        >
          <Icon name="phone" />
          <span>+91 {advocate.phones[0]}</span>
        </a>
      </div>
    </header>
  );
}
