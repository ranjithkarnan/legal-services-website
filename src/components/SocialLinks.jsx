import React from "react";
import { socialLinks } from "../data/site.js";
import Icon from "./Icon.jsx";

export default function SocialLinks({ keys, variant = "default", labelPrefix = "Open" }) {
  const selectedLinks = keys
    ? keys.map((key) => socialLinks.find((link) => link.key === key)).filter(Boolean)
    : socialLinks;

  return (
    <div className={`social-links ${variant}`} aria-label="Social media links">
      {selectedLinks.map((link) => (
        <a
          key={link.key}
          className="social-link"
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${labelPrefix} ${link.label}`}
          data-tooltip={link.label}
          style={{ "--brand-color": link.color }}
        >
          <Icon name={link.icon} />
        </a>
      ))}
    </div>
  );
}
