import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <h2>KRAFT & CO.</h2>
          <p>Thoughtful packaging. Natural impressions.</p>
        </div>

        <div className="footer-navigation">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/about">Our Story</Link>
          <Link to="/products">Our Products</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h4>Let's Connect</h4>
          <p>Have a packaging requirement?</p>
          <Link to="/contact" className="footer-contact">
            Send an enquiry ↗
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} KRAFT & CO.</span>
        <span>Made for better everyday packaging.</span>
      </div>
    </footer>
  );
}

export default Footer;