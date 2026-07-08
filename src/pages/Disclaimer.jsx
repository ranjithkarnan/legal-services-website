import SEO from "../components/SEO.jsx";
import LegalDisclaimer from "../components/LegalDisclaimer.jsx";

export default function Disclaimer() {
  return (
    <section className="page-section">
      <SEO
        title="Disclaimer | Advocate M. Tamilselvan"
        description="Website disclaimer for Advocate M. Tamilselvan, High Court Advocate in Chennai."
      />
      <div className="page-heading">
        <p className="eyebrow">Disclaimer</p>
        <h1>Website disclaimer</h1>
      </div>
      <div className="content-panel">
        <LegalDisclaimer />
        <p>
          The information available on this website is general in nature and may
          not apply to every situation. Visitors should not act solely on website
          content without obtaining appropriate legal guidance for their specific
          facts and documents.
        </p>
      </div>
    </section>
  );
}
