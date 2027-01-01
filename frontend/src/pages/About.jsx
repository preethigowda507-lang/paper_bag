
import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="page page-animate about-page">
      <section className="page-banner">
        <span className="eyebrow">BEHIND THE BRAND</span>
        <h1>Simple by nature.</h1>
        <p>
          Thoughtful brown kraft paper packaging for everyday business.
        </p>
      </section>

      <section className="about-content">
        <div className="about-image">
          <img
            src="/images/hero.jpg"
            alt="Brown kraft paper bags"
          />
          <span className="about-image-caption">
            NATURAL MATERIALS. TIMELESS DESIGN.
          </span>
        </div>

        <div className="about-copy">
          <span className="eyebrow">OUR STORY</span>
          <h2>Packaging with a natural point of view.</h2>

          <p>
            Shree Guru Raghavendra focuses on brown kraft paper bags
            that combine practical everyday use with a clean and
            attractive appearance.
          </p>

          <p>
            We aim to serve retailers, shops, boutiques and
            businesses looking for dependable paper packaging.
          </p>

          <Link to="/products" className="button-primary">
            Discover our products ↗
          </Link>
        </div>
      </section>

      <section className="about-values">
        <div className="value-card">
          <span>01</span>
          <h3>Quality first</h3>
          <p>Attention to the material and the details.</p>
        </div>

        <div className="value-card">
          <span>02</span>
          <h3>Natural design</h3>
          <p>Simple packaging with an understated appearance.</p>
        </div>

        <div className="value-card">
          <span>03</span>
          <h3>Business focused</h3>
          <p>Practical options for everyday commercial needs.</p>
        </div>
      </section>
    </div>
  );
}

export default About;
