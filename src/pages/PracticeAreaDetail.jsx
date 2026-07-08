import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import ContactForm from "../components/ContactForm.jsx";
import Icon from "../components/Icon.jsx";
import { practiceAreas } from "../data/site.js";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../data/seo.js";
import { createDirectWhatsAppUrl } from "../config/contactConfig.js";

export default function PracticeAreaDetail() {
  const { slug } = useParams();
  const area = practiceAreas.find((item) => item.slug === slug);

  if (!area) {
    return (
      <section className="page-section">
        <h1>Practice area not found</h1>
        <Link className="button primary" to="/practice-areas">View practice areas</Link>
      </section>
    );
  }

  const schema = [
    serviceSchema(area),
    faqSchema(area.faqs),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Practice Areas", path: "/practice-areas" },
      { name: area.title, path: `/practice-areas/${area.slug}` }
    ])
  ];

  return (
    <section className="page-section detail-page">
      <SEO
        title={`${area.title} | Advocate in Chennai`}
        description={`${area.description} ${area.keywords}.`}
        schema={schema}
      />
      <div className="page-heading">
        <p className="eyebrow">Practice Area</p>
        <h1>{area.title}</h1>
        <p>{area.intro}</p>
      </div>

      <div className="detail-grid">
        <article className="content-panel">
          <h2>Who may need this service</h2>
          <p>{area.whoNeeds}</p>
          <h2>Process</h2>
          <ol className="process-list compact">
            {area.process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {area.faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <h2>Related Articles</h2>
          <p>
            Visit the <Link className="inline-link" to="/resources">Legal Resources</Link> section for informational articles and legal awareness content.
          </p>
        </article>
        <aside className="form-panel sticky-panel">
          <h2>Contact for Guidance</h2>
          <a
            className="button primary full whatsapp-cta"
            href={createDirectWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" />
            WhatsApp
          </a>
          <ContactForm />
        </aside>
      </div>
    </section>
  );
}
