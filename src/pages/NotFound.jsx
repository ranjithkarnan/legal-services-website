import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function NotFound() {
  return (
    <section className="page-section not-found">
      <SEO
        title="Page Not Found | Advocate M. Tamilselvan"
        description="The requested page could not be found."
      />
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page may have moved or the address may be incorrect.</p>
      <Link className="button primary" to="/">Return Home</Link>
    </section>
  );
}
