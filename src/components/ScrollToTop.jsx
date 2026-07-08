import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function scrollToPageTop(behavior = "smooth") {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior
  });
}

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToPageTop("smooth");
  }, [pathname]);

  useEffect(() => {
    const handleInternalLinkClick = (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      const url = new URL(link.href, window.location.origin);
      const isInternal = url.origin === window.location.origin;
      const isSameRoute = url.pathname === window.location.pathname;

      if (isInternal && isSameRoute && !url.hash) {
        window.setTimeout(() => scrollToPageTop("smooth"), 0);
      }
    };

    document.addEventListener("click", handleInternalLinkClick, true);

    return () => document.removeEventListener("click", handleInternalLinkClick, true);
  }, []);

  return null;
}
