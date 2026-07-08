import React from "react";
import Icon from "./Icon.jsx";
import { Link } from "react-router-dom";

export default function PracticeCard({ area, className = "" }) {
  return (
    <article className={`practice-card reveal-card${className ? ` ${className}` : ""}`}>
      <div className="card-icon">
        <Icon name={area.icon} />
      </div>
      <h3>{area.title}</h3>
      <p>{area.description}</p>
      {area.slug && (
        <Link className="card-link" to={`/practice-areas/${area.slug}`}>
          Learn more
        </Link>
      )}
    </article>
  );
}
