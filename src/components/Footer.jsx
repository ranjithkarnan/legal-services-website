import React from "react";
import { Link } from "react-router-dom";
import { advocate, blogPosts, disclaimerText, practiceAreas } from "../data/site.js";
import Icon from "./Icon.jsx";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-advocate-info">
          <h2>{advocate.name}</h2>
          <p>{advocate.title}</p>
          <p>{advocate.court}</p>
          {/* <div className="footer-motto">
            <div className="footer-motto-title">
              <Icon name="scales" />
              <span>Committed to Justice</span>
            </div>
            <p className="footer-motto-text">
              Providing ethical legal guidance, protecting your rights, and
              representing your interests with professionalism and integrity.
            </p>
            <Link className="footer-motto-button" to="/contact">
              Request Consultation
            </Link>
          </div> */}
        </div>
        <div className="footer-contact">
          <h3>Contact</h3>
          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <div className="footer-contact-icon">
                <Icon name="phone" />
              </div>
              <div className="footer-contact-content">
                <a href="tel:+917418787369" aria-label="Call Advocate M. Tamilselvan">
                  +91 74187 87369
                </a>
                <a href="tel:+919080276545" aria-label="Call Advocate M. Tamilselvan">
                  +91 90802 76545
                </a>
              </div>
            </div>

            <div className="footer-contact-item">
              <div className="footer-contact-icon">
                <Icon name="mail" />
              </div>
              <div className="footer-contact-content">
                <a href={`mailto:${advocate.email}`} aria-label="Send Email">
                  {advocate.email}
                </a>
              </div>
            </div>

            <div className="footer-contact-item" aria-label="Office Address">
              <div className="footer-contact-icon">
                <Icon name="location" />
              </div>
              <div className="footer-contact-content">
                <address>
                  No.132/114,<br />
                  Ennore High Road,<br />
                  Karnesan Nagar,<br />
                  Korukkupet,<br />
                  Chennai - 600021
                </address>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-practice-areas">
          <h3>Practice Areas</h3>
          {practiceAreas.slice(0, 6).map((area) => (
            <Link key={area.slug} to={`/practice-areas/${area.slug}`}>
              {area.title}
            </Link>
          ))}
        </div>
        <div className="footer-recent-blogs">
          <h3>Recent Blogs</h3>
          {blogPosts.slice(0, 4).map((post) => (
            <Link key={post.slug} to={`/resources/${post.slug}`}>
              {post.title}
            </Link>
          ))}
        </div>
        <div className="footer-quick-links">
          <h3>Quick Links</h3>
          <Link to="/about">About Advocate</Link>
          <Link to="/practice-areas">Practice Areas</Link>
          <Link to="/resources">Legal Resources</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/testimonials">Client Feedback</Link>
          <Link to="/disclaimer">Disclaimer</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
        </div>
      </div>
      {/* <p className="footer-disclaimer">{disclaimerText}</p> */}
      <div className="footer-credit">
        <p>
          &copy; 2026 Advocate M. Tamilselvan. All Rights Reserved. Website
          Designed & Developed by{" "}
          <a href="https://rk-web-solutions.com/" target="_blank" rel="noopener noreferrer">
            RK Web Solutions
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
