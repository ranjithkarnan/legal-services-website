import SEO from "../components/SEO.jsx";
import { faqs } from "../data/site.js";
import { breadcrumbSchema, faqSchema } from "../data/seo.js";

export default function FAQ() {
  return (
    <section className="page-section">
      <SEO
        title="FAQ | Advocate in Chennai"
        description="Frequently asked questions about legal consultation, documents, confidentiality, and Madras High Court matters in Chennai."
        schema={[
          faqSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" }
          ])
        ]}
      />
      <div className="page-heading">
        <p className="eyebrow">FAQ</p>
        <h1>Frequently asked questions</h1>
      </div>
      <div className="faq-list wide">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
