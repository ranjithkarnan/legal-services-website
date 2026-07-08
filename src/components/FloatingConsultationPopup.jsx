import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createDirectWhatsAppUrl } from "../config/contactConfig.js";
import Icon from "./Icon.jsx";
import "./FloatingConsultationPopup.css";

const STORAGE_KEY = "consultationPopupClosedAt";
const COOLDOWN_MS = 2 * 60 * 1000;
const SHOW_DELAY_MS = 4000;

export default function FloatingConsultationPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const closedAt = Number(window.localStorage.getItem(STORAGE_KEY) || 0);
    const isCoolingDown = closedAt && Date.now() - closedAt < COOLDOWN_MS;

    if (isCoolingDown) return undefined;

    const timer = window.setTimeout(() => {
      setIsVisible(true);
    }, SHOW_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  const closePopup = () => {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside className="consultation-popup" aria-label="Consultation request prompt">
      <button
        className="consultation-popup-close"
        type="button"
        aria-label="Close consultation popup"
        onClick={closePopup}
      >
        &times;
      </button>
      <div className="consultation-popup-header">
        <span className="consultation-popup-icon">
          <Icon name="shield" />
        </span>
        <div>
          <p className="consultation-popup-label">Consultation</p>
          <h2>Need Legal Guidance?</h2>
        </div>
      </div>
      <p>
        Share your concern and request a consultation with Advocate M. Tamilselvan.
      </p>
      <div className="consultation-popup-actions">
        <Link
          className="consultation-popup-button primary"
          to="/contact"
          aria-label="Request Consultation"
          title="Request Consultation"
        >
          <Icon name="document" />
        </Link>
        <a
          className="consultation-popup-button secondary"
          href={createDirectWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp"
        >
          <Icon name="whatsapp" />
        </a>
        <a
          className="consultation-popup-button ghost"
          href="tel:+917418787369"
          aria-label="Call Now"
          title="Call Now"
        >
          <Icon name="phone" />
        </a>
      </div>
    </aside>
  );
}
