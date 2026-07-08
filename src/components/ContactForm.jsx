import { useState } from "react";
import { createConsultationMessage, createWhatsAppUrl } from "../config/contactConfig.js";
import DisclaimerModal from "./DisclaimerModal.jsx";
import Icon from "./Icon.jsx";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  caseType: "",
  message: "",
  preferredDate: ""
};

const requiredFields = {
  name: "Name is required.",
  phone: "Phone number is required.",
  caseType: "Case type is required.",
  message: "Message is required."
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const nextErrors = { ...current };
      delete nextErrors[name];
      return nextErrors;
    });
  };

  const validateForm = () => {
    const nextErrors = {};

    Object.entries(requiredFields).forEach(([field, message]) => {
      if (!form[field].trim()) {
        nextErrors[field] = message;
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitToWhatsapp = () => {
    const message = createConsultationMessage(form);
    window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setForm(initialForm);
    setErrors({});
    setShowDisclaimer(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;
    setShowDisclaimer(true);
  };

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input
            className={errors.name ? "input-error" : ""}
            name="name"
            value={form.name}
            onChange={updateField}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
        </label>
        <label>
          Phone Number
          <input
            className={errors.phone ? "input-error" : ""}
            name="phone"
            value={form.phone}
            onChange={updateField}
            inputMode="tel"
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && <span className="field-error" id="phone-error">{errors.phone}</span>}
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={updateField} />
        </label>
        <label>
          Subject
          <input name="subject" value={form.subject} onChange={updateField} required />
        </label>
        <label>
          Case Type
          <select
            className={errors.caseType ? "input-error" : ""}
            name="caseType"
            value={form.caseType}
            onChange={updateField}
            aria-invalid={errors.caseType ? "true" : "false"}
            aria-describedby={errors.caseType ? "case-type-error" : undefined}
          >
            <option value="">Select a case type</option>
            <option>Civil Cases</option>
            <option>Criminal Cases</option>
            <option>Family Disputes</option>
            <option>Property Matters</option>
            <option>Legal Notice</option>
            <option>Documentation & Agreement Review</option>
            <option>Bail Matters</option>
            <option>Consumer Disputes</option>
            <option>High Court Matters</option>
          </select>
          {errors.caseType && <span className="field-error" id="case-type-error">{errors.caseType}</span>}
        </label>
        <label>
          Preferred Consultation Date
          <input name="preferredDate" type="date" value={form.preferredDate} onChange={updateField} />
        </label>
        <label>
          Message
          <textarea
            className={errors.message ? "input-error" : ""}
            name="message"
            value={form.message}
            onChange={updateField}
            rows="5"
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
        </label>
        <button className="button primary full" type="submit">
          <Icon name="whatsapp" />
          Send via WhatsApp
        </button>
      </form>
      {showDisclaimer && (
        <DisclaimerModal onAccept={submitToWhatsapp} onClose={() => setShowDisclaimer(false)} />
      )}
    </>
  );
}
