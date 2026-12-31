import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page-banner">
      <span className="eyebrow">404 — PAGE NOT FOUND</span>

      <h1>Oops! Lost your way?</h1>

      <p>The page you are looking for does not exist.</p>

      <Link to="/" className="button-primary">
        Back to Home ↗
      </Link>
    </section>
  );
}

export default NotFound;
