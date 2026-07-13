import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileSearch,
  Landmark,
  MessagesSquare,
  PhoneCall,
  Scale
} from "lucide-react";
import SEO from "../components/SEO.jsx";
import PracticeCard from "../components/PracticeCard.jsx";
import Icon from "../components/Icon.jsx";
import SocialProofSection from "../components/SocialProofSection.jsx";
import LegalDisclaimer from "../components/LegalDisclaimer.jsx";
import { advocate, practiceAreas } from "../data/site.js";
import { organizationSchema, websiteSchema } from "../data/seo.js";
import {
  contactConfig,
  createDirectWhatsAppUrl
} from "../config/contactConfig.js";
import advocateProfile from "../assets/advocate-profile.svg";
import heroImage from "../assets/legal-hero.png";
import highlightCivil from "../assets/highlight-civil.png";
import highlightConsultation from "../assets/highlight-consultation.png";
import highlightDocumentation from "../assets/highlight-documentation.png";
import highlightHighCourt from "../assets/highlight-high-court.png";
import highlightProperty from "../assets/highlight-property.png";
import highlightRepresentation from "../assets/highlight-representation.png";

const heroHeading = "Justice Through Knowledge, Integrity & Dedication";
const heroHeadingWords = heroHeading.split(" ");
const highlightCards = [
  {
    icon: "court",
    title: "Representing Clients",
    image: highlightRepresentation,
    description:
      "Professional legal representation with careful attention to each client's matter."
  },
  {
    icon: "columns",
    title: "High Court Matters",
    image: highlightHighCourt,
    description:
      "Guidance and representation for matters connected with the Madras High Court."
  },
  {
    icon: "document",
    title: "Legal Documentation",
    image: highlightDocumentation,
    description:
      "Assistance with legal notices, agreements, documents, and verification support."
  },
  {
    icon: "people",
    title: "Confidential Consultation",
    image: highlightConsultation,
    description:
      "Private and respectful consultation to understand your concern and possible next steps."
  },
  {
    icon: "document",
    title: "Property Verification",
    image: highlightProperty,
    description:
      "Support for reviewing property documents and identifying legal concerns before decisions."
  },
  {
    icon: "scales",
    title: "Civil Litigation",
    image: highlightCivil,
    description:
      "Legal support for civil disputes, claims, notices, and court-related proceedings.  "
  }
];
const whyCards = [
  {
    title: "Ethical Practice",
    description:
      "Every matter is approached with fairness, professional responsibility, and respect for legal procedure."
  },
  {
    title: "Client Confidentiality",
    description:
      "Client information and case discussions are handled with privacy, discretion, and professional care."
  },
  {
    title: "Professional Guidance",
    description:
      "Clear legal guidance is provided after understanding the facts, documents, and available lawful options."
  },
  {
    title: "Timely Assistance",
    description:
      "Matters are reviewed with attention to urgency, required timelines, and appropriate next steps."
  },
  {
    title: "Transparent Communication",
    description:
      "Clients are guided with clear communication about process, documents, and possible legal routes."
  },
  {
    title: "Dedicated Representation",
    description:
      "Each matter receives focused attention with preparation, responsibility, and commitment."
  }
];
const processSteps = [
  { title: "Call", icon: PhoneCall },
  { title: "Consultation", icon: MessagesSquare },
  { title: "Document Review", icon: FileSearch },
  { title: "Legal Opinion", icon: Scale },
  { title: "Representation", icon: Landmark }
];

export default function Home() {
  const [activeHighlight, setActiveHighlight] = useState(null);

  const handleHighlightToggle = (index) => {
    setActiveHighlight((current) => (current === index ? null : index));
  };

  const handleHighlightKeyDown = (event, index) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleHighlightToggle(index);
    }
  };

  return (
    <>
      <SEO
        title="M. Tamilselvan, B.Com., LLB | High Court Advocate Chennai"
        description="Informational website for Advocate M. Tamilselvan, High Court Advocate in Chennai, Korukkupet, and Madras High Court legal matters."
        schema={[organizationSchema(), websiteSchema()]}
      />
      <section className="hero">
        <img src={heroImage} alt="" className="hero-image" />
        <div className="hero-overlay" />
        <div className="particle-field" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="hero-content">
          <p className="eyebrow">{advocate.court}</p>
          <h1
            className="hero-heading"
            aria-label="Justice Through Knowledge, Integrity and Dedication"
          >
            {heroHeadingWords.map((word, wordIndex) => {
              const previousLetters = heroHeadingWords
                .slice(0, wordIndex)
                .reduce((total, currentWord) => total + currentWord.length + 1, 0);

              return (
                <span className="hero-heading-word" key={`${word}-${wordIndex}`}>
                  {Array.from(word).map((letter, letterIndex) => (
                    <span
                      className="hero-heading-letter"
                      style={{ "--letter-index": previousLetters + letterIndex }}
                      key={`${letter}-${letterIndex}`}
                      aria-hidden="true"
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              );
            })}
          </h1>
          <p className="hero-title">
            {advocate.name} &middot; {advocate.title}
          </p>
          <p>
            Professional Legal Assistance for Individuals, Families, Businesses
            and High Court Matters in Chennai.
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/contact">
              Book Consultation
            </Link>
            {/* <a
              className="button secondary"
              href={createDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a> */}
            {/* <a className="button primary" href={`tel:${advocate.phones[0]}`}>
              Call Now
            </a> */}
          </div>
        </div>
        <div className="hero-photo-card">
          <img
            src={advocateProfile}
            alt="Advocate M. Tamilselvan profile"
            className="hero-profile-photo"
          />
          <div className="hero-profile-caption">
            <strong>{advocate.name}</strong>
            <span>{advocate.title}</span>
          </div>
        </div>
      </section>

      <section className="section trust-section">
        <div className="section-heading">
          <p className="eyebrow">Professional Highlights</p>
          <h2>Structured legal support for important matters</h2>
        </div>
        <div className="trust-grid">
          {highlightCards.map(({ icon, title, image, description }, index) => (
            <article
              className={`trust-item flip-card${activeHighlight === index ? " is-flipped" : ""}`}
              key={title}
              tabIndex="0"
              role="button"
              aria-label={`${title}. Tap or press Enter to view details.`}
              onClick={() => handleHighlightToggle(index)}
              onKeyDown={(event) => handleHighlightKeyDown(event, index)}
              onBlur={() => setActiveHighlight(null)}
            >
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <img
                    className="highlight-card-image"
                    src={image}
                    alt=""
                    aria-hidden="true"
                  />
                  <div className="highlight-card-title">
                    <Icon name={icon} />
                    <h3>{title}</h3>
                  </div>
                </div>
                <div className="flip-card-back">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span>Learn More &rarr;</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section why-section">
        <div className="section-heading">
          <p className="eyebrow">Why Choose Us</p>
          <h2>Premium legal experience, grounded in professional ethics</h2>
        </div>
        <div className="card-grid three why-grid">
          {whyCards.map(({ title, description }, index) => (
            <article className="practice-card why-card reveal-card" key={title}>
              <span className="why-card-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="card-icon">
                <Icon name="shield" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Practice Areas</p>
            <h2>Legal practice information</h2>
          </div>
          <Link className="text-link" to="/practice-areas">
            View all areas
          </Link>
        </div>
        <div className="card-grid three practice-preview-grid">
          {practiceAreas.slice(0, 6).map((area) => (
            <PracticeCard
              key={area.title}
              area={area}
              className="practice-preview-card"
            />
          ))}
        </div>
      </section>

      <section className="section process-section">
        <div className="section-heading">
          <p className="eyebrow">Consultation Process</p>
          <h2>Clear steps from enquiry to representation</h2>
        </div>
        <ol className="process-list">
          {processSteps.map(({ title, icon: StepIcon }) => (
            <li key={title} tabIndex="0">
              <span className="process-icon-badge" aria-hidden="true">
                <StepIcon size={30} strokeWidth={2.1} />
              </span>
              <span className="process-step-title">{title}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section location-band">
        <div>
          <p className="eyebrow">Location</p>
          <h2>Chennai, Korukkupet, and Madras High Court</h2>
          <p>
            The office is located at Ennore High Road, Karnesan Nagar, Korukkupet,
            Chennai. The website is intended to help visitors find contact details
            and basic information about legal services in Chennai.
          </p>
        </div>
        <div className="location-list">
          <span>Advocate in Chennai</span>
          <span>Advocate in Korukkupet</span>
          <span>High Court Advocate Chennai</span>
          <span>Legal Consultation Chennai</span>
          <span>Madras High Court Advocate</span>
        </div>
      </section>

      <section className="section google-business-section office-visit-section">
        <div className="section-heading">
          <p className="eyebrow">Visit Our Office</p>
          <h2>Find our office in Korukkupet, Chennai, and request a legal consultation during office hours.</h2>
        </div>
        <div className="google-grid office-visit-grid">
          <div className="office-info-panel">
            <article className="office-info-card">
              <h3>Office Address</h3>
              <address>
                No.132/114,<br />
                Ennore High Road,<br />
                Karnesan Nagar,<br />
                Korukkupet,<br />
                Chennai &ndash; 600021
              </address>
            </article>

            <article className="office-info-card">
              <h3>Office Hours</h3>
              <div className="office-hours-list">
                <div>
                  <strong>Monday &ndash; Saturday</strong>
                  <span>10:00 AM &ndash; 7:00 PM</span>
                </div>
                <div>
                  <strong>Sunday</strong>
                  <span>By Appointment</span>
                </div>
              </div>
            </article>

            <article className="office-info-card">
              <h3>Driving Directions</h3>
              <a
                className="button primary office-directions-button"
                href={contactConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </a>
            </article>

            <article className="office-info-card google-profile-card">
              <h3>Google Business Profile</h3>
              <p>Our Google Business Profile will be available soon.</p>
              <p>Visitors will be able to:</p>
              <ul>
                <li>View office location</li>
                <li>Get directions</li>
                <li>Check office hours</li>
                <li>Read public reviews</li>
                <li>Contact directly</li>
              </ul>
            </article>
          </div>
          <div className="office-map-card">
            <iframe
              title="Office Location - Advocate M. Tamilselvan"
              src={contactConfig.googleMapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <SocialProofSection />

      <section className="section disclaimer-note">
        <LegalDisclaimer />
      </section>
    </>
  );
}
