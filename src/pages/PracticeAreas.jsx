import SEO from "../components/SEO.jsx";
import PracticeCard from "../components/PracticeCard.jsx";
import { practiceAreas } from "../data/site.js";

export default function PracticeAreas() {
  return (
    <section className="page-section practice-areas-page">
      <SEO
        title="Practice Areas | Advocate in Chennai and Korukkupet"
        description="Informational practice areas for civil, criminal, family, property, legal notice, documentation, bail, consumer, and High Court matters in Chennai."
      />
      <div className="page-heading">
        <p className="eyebrow">Practice Areas</p>
        <h1>Legal matters handled with professional care</h1>
      </div>
      <div className="card-grid three practice-area-grid">
        {practiceAreas.map((area) => (
          <PracticeCard
            key={area.title}
            area={area}
            className="practice-area-card"
          />
        ))}
      </div>
    </section>
  );
}
