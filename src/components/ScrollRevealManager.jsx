import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const revealSelectors = [
  ".page-transition .section",
  ".page-transition .page-section .content-panel",
  ".page-transition .page-section .form-panel",
  ".page-transition .page-section .map-placeholder",
  ".page-transition .page-section .legal-disclaimer",
  ".page-transition .page-section .testimonial-disclaimer",
  ".page-transition .page-section .testimonial-cta",
  ".page-transition .page-section .blog-tools",
  ".page-transition .page-section .guide-strip",
  ".page-transition .card-grid > *",
  ".page-transition .trust-grid > *",
  ".page-transition .testimonial-grid > *",
  ".page-transition .profile-grid > *",
  ".page-transition .process-list > *",
  ".page-transition .timeline-list > *",
  ".page-transition .faq-list > *",
  ".page-transition .google-grid > *",
  ".page-transition .detail-grid > *",
  ".page-transition .contact-layout > *"
];

export default function ScrollRevealManager() {
  const location = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = Array.from(document.querySelectorAll(revealSelectors.join(",")));

    if (prefersReducedMotion) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -18% 0px",
        threshold: 0.18
      }
    );

    elements.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  return null;
}
