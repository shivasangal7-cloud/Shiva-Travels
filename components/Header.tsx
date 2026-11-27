export default function Header() {
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER || "+919805631357";
  return <header className="container nav">
    <a className="brand" href="/">SHIVA <span>TRAVELS</span></a>
    <p>+91 9805631357</p>
    <nav className="nav-links" style={{ display: "flex", gap: 25, fontSize: 14, 
      fontWeight: 700, color: "#496057" }}>
      <a href="/#packages">Packages</a><a href="/#destinations">Destinations</a>
      <a href="/#why-us">Why us</a><a href="/book">Plan Trip</a><a href="/#about">About Us</a>
      <a href="/#reviews">Reviews</a>
    </nav>
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <a className="btn secondary" href={`tel:${phone}`}>Call us</a>
      <a className="btn" href="/book">Enquire now</a></div>
  </header>;
}
