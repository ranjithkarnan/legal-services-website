import React, { useEffect, useRef, useState } from "react";
import { disclaimerText } from "../data/site.js";
import Icon from "./Icon.jsx";

export default function LegalDisclaimer() {
  const noticeRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = noticeRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      ref={noticeRef}
      className={`legal-disclaimer ${isVisible ? "visible" : ""}`}
      aria-label="Important legal disclaimer"
    >
      <div className="legal-disclaimer-header">
        <span className="legal-disclaimer-icon">
          <Icon name="shield" />
        </span>
        <h2>IMPORTANT DISCLAIMER</h2>
      </div>
      <p>{disclaimerText}</p>
    </aside>
  );
}
