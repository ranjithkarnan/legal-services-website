import SEO from "../components/SEO.jsx";
import ContactForm from "../components/ContactForm.jsx";
import Icon from "../components/Icon.jsx";
import { advocate } from "../data/site.js";
import { breadcrumbSchema, organizationSchema } from "../data/seo.js";
import { contactConfig, createDirectWhatsAppUrl } from "../config/contactConfig.js";

export default function Contact() {
  return (
    <section className="page-section contact-page">
      <SEO
        title="Contact Advocate M. Tamilselvan | Korukkupet Chennai"
        description="Contact Advocate M. Tamilselvan, High Court Advocate in Chennai and Korukkupet, by phone, WhatsApp, email, or enquiry form."
        schema={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" }
          ])
        ]}
      />
      <div className="page-heading">
        <p className="eyebrow">Contact</p>
        <h1>Contact details and enquiry form</h1>
      </div>
      <div className="contact-layout">
        <aside className="contact-card">
          <div className="contact-card-heading">
            <h2>{advocate.name}</h2>
            <p>{advocate.title}</p>
          </div>
          <div className="contact-detail-list">
            <div className="contact-detail-item">
              <span className="contact-detail-icon">
                <Icon name="phone" />
              </span>
              <div className="contact-detail-content">
                <a href={`tel:${advocate.phones[0]}`}>{advocate.phones[0]}</a>
                <a href={`tel:${advocate.phones[1]}`}>{advocate.phones[1]}</a>
              </div>
            </div>
            <div className="contact-detail-item">
              <span className="contact-detail-icon">
                <Icon name="mail" />
              </span>
              <div className="contact-detail-content">
                <a href={`mailto:${advocate.email}`}>{advocate.email}</a>
              </div>
            </div>
            <div className="contact-detail-item">
              <span className="contact-detail-icon">
                <Icon name="location" />
              </span>
              <div className="contact-detail-content">
                <address>{advocate.address}</address>
              </div>
            </div>
            <div className="contact-detail-item">
              <span className="contact-detail-icon">
                <Icon name="court" />
              </span>
              <div className="contact-detail-content">
                <span>{advocate.officeHours}</span>
              </div>
            </div>
          </div>
          <div className="contact-action-grid">
            <a
              className="button primary full"
              href={createDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a className="button ghost dark full" href={`mailto:${advocate.email}`} target="_blank" rel="noreferrer">
              Email
            </a>
            <a className="button ghost dark full" href={contactConfig.googleMapsUrl} target="_blank" rel="noreferrer">
              Google Maps
            </a>
          </div>
        </aside>
        <div className="form-panel">
          <ContactForm />
        </div>
      </div>
      <div className="google-grid contact-google-grid">
        <div className="contact-map-card">
          <iframe
            title="Office Location - Advocate M. Tamilselvan"
            src={contactConfig.googleMapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="content-panel contact-office-panel">
          <h2>Office</h2>
          <p>{advocate.address}</p>
          <h2>Business Hours</h2>
          <p>{advocate.officeHours}</p>
          <h2>Driving Directions</h2>
          <p>Open Google Maps for route guidance to the office location.</p>
        </div>
      </div>
    </section>
  );
}
