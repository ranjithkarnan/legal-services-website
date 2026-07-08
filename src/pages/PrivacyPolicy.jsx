import SEO from "../components/SEO.jsx";
import { advocate } from "../data/site.js";

export default function PrivacyPolicy() {
  return (
    <section className="page-section">
      <SEO
        title="Privacy Policy | Advocate M. Tamilselvan"
        description="Privacy policy for visitors contacting Advocate M. Tamilselvan through phone, email, WhatsApp, or enquiry form."
      />
      <div className="page-heading">
        <p className="eyebrow">Privacy Policy</p>
        <h1>Privacy policy</h1>
      </div>
      <div className="content-panel">
        <p>
          This website collects only the information voluntarily provided by
          visitors through phone, email, WhatsApp, or the contact form. Such
          information may include name, phone number, case type, and message.
        </p>
        <p>
          Information shared by visitors is used only for communication and
          preliminary understanding of the enquiry. It is not sold or shared for
          marketing purposes.
        </p>
        <p>
          Visitors may contact {advocate.email} for privacy-related questions
          connected with this website.
        </p>
      </div>
    </section>
  );
}
