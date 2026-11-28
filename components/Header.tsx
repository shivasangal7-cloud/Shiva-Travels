"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER || "+919805631357";
  return <header className="container nav">
    <a className="brand" href="/">SHIVA <span>TRAVELS</span></a>
    <p>+91 9805631357</p>
    <nav className="nav-links">
      <a href="/#packages">Packages</a><a href="/#destinations">Destinations</a>
      <a href="/#why-us">Why us</a><a href="/book">Plan Trip</a><a href="/#about">About Us</a>
      <a href="/#reviews">Reviews</a>
    </nav>
    <div className="mobile-nav">
      <button className="mobile-nav-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-nav-menu" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "Close" : "Menu"}
      </button>
      {menuOpen && <nav className="mobile-nav-menu" id="mobile-nav-menu" aria-label="Main navigation">
        <a href="/#packages" onClick={() => setMenuOpen(false)}>Packages</a>
        <a href="/#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
        <a href="/#why-us" onClick={() => setMenuOpen(false)}>Why us</a>
        <a href="/book" onClick={() => setMenuOpen(false)}>Plan Trip</a>
        <a href="/#about" onClick={() => setMenuOpen(false)}>About Us</a>
        <a href="/#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
      </nav>}
    </div>
    <div className="nav-actions">
      <a className="btn secondary" href={`tel:${phone}`}>Call us</a>
      <a className="btn" href="/book">Enquire now</a></div>
  </header>;
}
