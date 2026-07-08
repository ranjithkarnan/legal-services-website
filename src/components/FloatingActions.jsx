import React from "react";
import { socialLinks } from "../data/site.js";
import Icon from "./Icon.jsx";

const actions = socialLinks.filter((link) => ["whatsapp", "call"].includes(link.key));

export default function FloatingActions() {
  return (
    <>
      <div className="floating-actions" aria-label="Quick contact actions">
        {actions.map((link) => (
          <a
            key={link.key}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            data-tooltip={link.label}
            style={{ "--brand-color": link.color }}
          >
            <Icon name={link.icon} />
          </a>
        ))}
      </div>
      <div className="mobile-contact-bar" aria-label="Quick contact actions">
        {actions
          .slice()
          .reverse()
          .map((link) => (
            <a key={link.key} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
              <Icon name={link.icon} />
              <span>{link.key === "call" ? "Call Now" : "WhatsApp"}</span>
            </a>
          ))}
      </div>
    </>
  );
}
