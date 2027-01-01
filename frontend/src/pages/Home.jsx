
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            SHREE GURU RAGHAVENDRA
          </span>

          <h1>
            Carry your brand
            <br />
            <em>with purpose.</em>
          </h1>

          <p>
            Discover beautifully practical brown kraft paper bags
            designed to bring a natural touch to your business.
          </p>

          <div className="hero-actions">
            <Link to="/products" className="button-primary">
              Explore Collection ↗
            </Link>

            <Link to="/about" className="text-link">
              Discover our story
            </Link>
          </div>

          <div className="hero-note">
            <span>01 — QUALITY</span>
            <span>02 — SIMPLICITY</span>
            <span>03 — PURPOSE</span>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="/images/hero.jpg"
            alt="Brown kraft paper bags"
          />

          <div className="image-caption">
            <span>THE EVERYDAY COLLECTION</span>
            <span>01 / 03</span>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="intro-section">
        <span className="eyebrow">
          A MORE NATURAL CHOICE
        </span>

        <h2>
          The beauty of simplicity.
          <br />
          The strength of <em>good packaging.</em>
        </h2>

        <p>
          Shree Guru Raghavendra offers brown kraft paper bags
          for retail stores, shops and everyday businesses.
          Practical packaging with a clean, understated appearance.
        </p>
      </section>

      {/* COLLECTION SECTION */}
      <section className="home-collection">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR COLLECTION</span>
            <h2>Made to carry more.</h2>
          </div>

          <Link to="/products" className="text-link">
            View all products ↗
          </Link>
        </div>

        <div className="collection-grid">
          <article className="collection-card">
            <img
              src="/images/flat_kraft_bags.jpg.jpeg"
              alt="Flat kraft paper bags"
            />

            <div>
              <span>01 / RETAIL</span>
              <h3>Flat Kraft Bags</h3>
            </div>
          </article>

          <article className="collection-card">
            <img
              src="/images/sos_paper_bags.jpg"
              alt="SOS kraft paper bags"
            />

            <div>
              <span>02 / EVERYDAY</span>
              <h3>SOS Paper Bags</h3>
            </div>
          </article>

          <article className="collection-card">
            <img
              src="/images/hero.jpg"
              alt="Brown kraft paper bag collection"
            />

            <div>
              <span>03 / BUSINESS</span>
              <h3>Kraft Bag Collection</h3>
            </div>
          </article>
        </div>
      </section>

      {/* STATEMENT SECTION */}
      <section className="statement-section">
        <span className="eyebrow">
          PACKAGING THAT SPEAKS
        </span>

        <h2>
          Your product deserves
          <br />
          a beautiful <em>first impression.</em>
        </h2>

        <Link to="/contact" className="button-light">
          Discuss Your Requirement ↗
        </Link>
      </section>
    </>
  );
}

export default Home;
