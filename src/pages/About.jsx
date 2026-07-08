import SEO from "../components/SEO.jsx";
import { advocate } from "../data/site.js";
import { breadcrumbSchema } from "../data/seo.js";

export default function About() {
  return (
    <section className="page-section">
      <SEO
        title="About Advocate M. Tamilselvan | High Court Advocate Chennai"
        description="Professional biography of Advocate M. Tamilselvan, B.Com., LLB, High Court Advocate practicing in Chennai and Madras High Court."
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Advocate", path: "/about" }
        ])}
      />
      <div className="page-heading">
        <p className="eyebrow">About Advocate</p>
        <h1>{advocate.name}</h1>
      </div>
      <div className="content-panel">
        <p>
          M. Tamilselvan, B.Com., LLB, practices law in Chennai. He represents
          clients before the Madras High Court and other local courts depending on
          what each case needs.
        </p>
        <p>
          His legal work is built on careful preparation and clear communication
          with clients. Each matter is approached with attention to facts,
          documents, procedure, and the legal remedies available.
        </p>
        <p>
          His practice covers legal guidance, court representation, drafting, and
          documentation support. Clients may approach him for civil, criminal,
          family, property, consumer, bail, and High Court matters.
        </p>
        <p>
          He looks at every case individually, including the specific facts,
          documents, urgency, and suitable legal options. Client confidentiality
          and strict ethics guide the practice.
        </p>
        <p>
          Visitors can use this website to understand his legal services and may
          contact him voluntarily to discuss their situation.
        </p>
      </div>

      <div className="profile-grid">
        {[
          ["Education", "B.Com., LL.B"],
          ["Mission", "To provide clear, ethical, and document-based legal guidance."],
          ["Vision", "To support informed access to legal remedies for people in Chennai and nearby areas."],
          ["Values", "Confidentiality, preparation, professional responsibility, and respectful communication."],
          ["Legal Philosophy", "Every matter should be understood through its facts, records, urgency, and lawful options."]
        ].map(([title, text]) => (
          <article className="profile-card" key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <section className="timeline-section">
        <div className="section-heading">
          <p className="eyebrow">Career Journey</p>
          <h2>Professional practice timeline</h2>
        </div>
        <ol className="timeline-list">
          <li>
            <strong>Legal Education</strong>
            <span>Completed commerce and law education: B.Com., LL.B.</span>
          </li>
          <li>
            <strong>Practice in Chennai</strong>
            <span>Built legal practice focused on court representation, drafting, and documentation.</span>
          </li>
          <li>
            <strong>Madras High Court Matters</strong>
            <span>Represents clients in appropriate High Court and local court proceedings.</span>
          </li>
        </ol>
      </section>
    </section>
  );
}
