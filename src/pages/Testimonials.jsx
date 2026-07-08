import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import Icon from "../components/Icon.jsx";
import { createDirectWhatsAppUrl } from "../config/contactConfig.js";
import { breadcrumbSchema } from "../data/seo.js";

const testimonials = [
  {
    initials: "R.K.",
    matter: "Property Guidance",
    date: "Jan 2026",
    feedback:
      "Received clear guidance on the documents required for my property matter. The consultation helped me understand the next steps."
  },
  {
    initials: "S.P.",
    matter: "Legal Notice",
    date: "Dec 2025",
    feedback:
      "The notice process was explained in a simple and professional manner. I was able to organize the required documents properly."
  },
  {
    initials: "M.A.",
    matter: "Family Matter",
    date: "Nov 2025",
    feedback:
      "The consultation was handled with patience and confidentiality. I understood the available legal options more clearly."
  },
  {
    initials: "K.D.",
    matter: "Civil Case",
    date: "Oct 2025",
    feedback:
      "The discussion helped me understand the court process and the importance of maintaining complete records."
  },
  {
    initials: "V.R.",
    matter: "Documentation",
    date: "Sep 2025",
    feedback:
      "The agreement review was explained clearly, including points that required attention before signing."
  },
  {
    initials: "A.S.",
    matter: "Consumer Matter",
    date: "Aug 2025",
    feedback:
      "The guidance helped me prepare the documents and understand the basic procedure for my consumer concern."
  }
];

export default function Testimonials() {
  return (
    <section className="page-section testimonials-page">
      <SEO
        title="Client Feedback | Advocate M. Tamilselvan"
        description="Read client feedback shared voluntarily by individuals who contacted Advocate M. Tamilselvan for legal guidance in Chennai."
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Client Feedback", path: "/testimonials" }
        ])}
      />

      <div className="page-heading">
        <p className="eyebrow">Client Feedback</p>
        <h1>Client Feedback</h1>
        <p>
          Experiences shared by individuals who voluntarily contacted Advocate M. Tamilselvan.
        </p>
      </div>

      <aside className="testimonial-disclaimer" aria-label="Client feedback disclaimer">
        <Icon name="shield" />
        <p>
          Client feedback shown here is for informational purposes only and does not imply any guarantee of outcome, solicitation, advertisement, or legal advice.
        </p>
      </aside>

      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={`${item.initials}-${item.matter}`}>
            <div className="testimonial-card-top">
              <span className="testimonial-initials">{item.initials}</span>
              <span className="testimonial-rating" aria-label="Subtle rating">★★★★★</span>
            </div>
            <p className="testimonial-feedback">“{item.feedback}”</p>
            <div className="testimonial-meta">
              <span>{item.matter}</span>
              <span>{item.date}</span>
            </div>
          </article>
        ))}
      </div>

      <section className="testimonial-cta" aria-label="Request legal guidance">
        <div>
          <p className="eyebrow">Consultation</p>
          <h2>Need Legal Guidance?</h2>
        </div>
        <div className="testimonial-cta-actions">
          <Link className="button primary" to="/contact">
            Request Consultation
          </Link>
          <a
            className="button secondary"
            href={createDirectWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a className="button ghost" href="tel:+917418787369">
            Call Now
          </a>
        </div>
      </section>
    </section>
  );
}
