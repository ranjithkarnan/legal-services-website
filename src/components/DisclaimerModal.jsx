import { disclaimerText } from "../data/site.js";

export default function DisclaimerModal({ onAccept, onClose }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="disclaimer-title">
      <div className="modal-panel">
        <h2 id="disclaimer-title">Contact Disclaimer</h2>
        <p>{disclaimerText}</p>
        <div className="modal-actions">
          <button className="button secondary" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="button primary" type="button" onClick={onAccept}>
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
