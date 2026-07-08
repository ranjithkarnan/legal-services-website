import SEO from "../components/SEO.jsx";
import ContactForm from "../components/ContactForm.jsx";
import Icon from "../components/Icon.jsx";
import { advocate } from "../data/site.js";
import { breadcrumbSchema, organizationSchema } from "../data/seo.js";
import { createDirectWhatsAppUrl } from "../config/contactConfig.js";

export default function Contact() {
  return (
    <section className="page-section">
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
          <h2>{advocate.name}</h2>
          <p>{advocate.title}</p>
          <a href={`tel:${advocate.phones[0]}`}>
            <Icon name="phone" /> {advocate.phones[0]}
          </a>
          <a href={`tel:${advocate.phones[1]}`}>
            <Icon name="phone" /> {advocate.phones[1]}
          </a>
          <a href={`mailto:${advocate.email}`}>
            <Icon name="mail" /> {advocate.email}
          </a>
          <p>
            <Icon name="location" /> {advocate.address}
          </p>
          <p>
            <Icon name="court" /> {advocate.officeHours}
          </p>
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
          <a className="button ghost dark full" href="https://maps.google.com/" target="_blank" rel="noreferrer">
            Google Maps
          </a>
        </aside>
        <div className="form-panel">
          <ContactForm />
        </div>
      </div>
      <div className="google-grid contact-google-grid">
        <div className="map-placeholder">
          <Icon name="location" />
          <span>Google Map Placeholder - Korukkupet, Chennai</span>
        </div>
        <div className="content-panel">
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
