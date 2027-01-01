
import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <img
          src="/images/logo.png"
          alt="Shree Guru Raghavendra logo"
          className="brand-logo"
        />

        <span>
          SHREE GURU
          <span className="brand-light"> RAGHAVENDRA</span>
          <small>PACKAGING WITH PURPOSE</small>
        </span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">Our Story</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <Link to="/contact" className="nav-cta">
        Get a Quote <span>↗</span>
      </Link>
    </header>
  );
}

export default Navbar;
