

import React from "react";
import {
  FaFacebookF,
  FaGoogle,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube
} from "react-icons/fa6";

const socialIcons = {
  whatsapp: FaWhatsapp,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  x: FaXTwitter,
  google: FaGoogle
};

const icons = {
  scales: (
    <>
      <path d="M12 3v18" />
      <path d="M5 7h14" />
      <path d="M7 7l-4 7h8L7 7Z" />
      <path d="M17 7l-4 7h8l-4-7Z" />
      <path d="M8 21h8" />
    </>
  ),
  court: (
    <>
      <path d="M4 10h16" />
      <path d="M6 10v9" />
      <path d="M10 10v9" />
      <path d="M14 10v9" />
      <path d="M18 10v9" />
      <path d="M3 19h18" />
      <path d="M12 3 4 8h16l-8-5Z" />
    </>
  ),
  document: (
    <>
      <path d="M7 3h7l4 4v14H7V3Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </>
  ),
  phone: (
    <>
      <path d="M8 5 6 7c1 5 5 9 10 11l2-2v-3l-4-1-2 2c-2-1-4-3-5-5l2-2-1-4H8Z" />
    </>
  ),
  location: (
    <>
      <path d="M12 21s7-5 7-11a7 7 0 0 0-14 0c0 6 7 11 7 11Z" />
      <path d="M12 10.5h.01" />
    </>
  ),
  mail: (
    <>
      <path d="M4 6h16v12H4V6Z" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  people: (
    <>
      <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M2 20c.7-4 3-6 7-6s6.3 2 7 6" />
      <path d="M16 11a2.5 2.5 0 0 0 0-5" />
      <path d="M18 14c2 .7 3.3 2.6 4 6" />
    </>
  ),
  notice: (
    <>
      <path d="M6 4h12v16H6V4Z" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
      <path d="M9 16h3" />
    </>
  ),
  file: (
    <>
      <path d="M5 4h14v16H5V4Z" />
      <path d="M8 8h8" />
      <path d="M8 12h8" />
      <path d="M8 16h5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-5" />
    </>
  ),
  balance: (
    <>
      <path d="M12 4v16" />
      <path d="M6 8h12" />
      <path d="M6 8l-3 6h6L6 8Z" />
      <path d="M18 8l-3 6h6l-3-6Z" />
    </>
  ),
  columns: (
    <>
      <path d="M4 9h16" />
      <path d="M5 20h14" />
      <path d="M7 9v11" />
      <path d="M12 9v11" />
      <path d="M17 9v11" />
      <path d="M12 3 4 8h16l-8-5Z" />
    </>
  )
};

export default function Icon({ name, className = "" }) {
  const SocialIcon = socialIcons[name];

  if (SocialIcon) {
    return <SocialIcon className={`icon social-icon ${className}`} aria-hidden="true" />;
  }

  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name] || icons.scales}
    </svg>
  );
}
