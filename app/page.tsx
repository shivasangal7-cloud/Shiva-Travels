import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reviews from "@/components/Reviews";
import { samplePackages } from "@/lib/data";

export default function Home() {
 return <><Header/><main className="container">
  <section className="hero"><div className="hero-content"><div className="eyebrow">Discover Himachal Pradesh</div><h1>Your mountains.<br/>Your memories.</h1><p>Explore Himachal packages, enquire about hotels and cabs, or call our team. We will check availability and confirm your booking personally.</p><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><a className="btn" href="/book">Send an enquiry →</a><a className="btn secondary" href={`tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER || "+919805631357"}`}>Call to book</a></div></div></section>
  <section className="section" id="packages"><div className="eyebrow" style={{color:"#b47a27"}}>Curated journeys</div><h2>Popular Himachal packages</h2><p className="muted">Starting prices are indicative. Final pricing and booking confirmation are shared by our team after checking availability.</p>
   <div className="grid">{samplePackages.map(p=><article className="card" key={p.id}><img src={p.image_url} alt={p.destination}/><div className="card-body"><span className="pill">{p.duration}</span><h3 style={{marginTop:12}}>{p.name}</h3><p className="muted">{p.summary}</p><div className="price">{p.price_per_person} <small style={{fontSize:12,fontWeight:500}}> / person*</small></div><a className="btn" href={`/book?package=${p.slug}`}>Enquire / Book</a></div></article>)}</div>
  </section>
  <section className="section" id="destinations"><div className="eyebrow" style={{color:"#b47a27"}}>Find your kind of mountains</div><h2>Explore Himachal</h2><div className="features">
   {["Dharmshala & Kangra","Palampur & Baijnath","Bir Billing", "Manali", "Mandi", "Dalhousie & Khajjiar" ].map((x,i)=><div className="feature" key={x}><b>{x}</b><span className="muted">Ask us for a tailored itinerary and stay options.</span></div>)}
  </div></section>
  <section className="section" id="why-us"><h2>Travel with local support</h2><div className="features"><div className="feature"><b>Local knowledge</b><span className="muted">Itineraries designed around real road conditions and seasonal travel.</span></div><div className="feature"><b>Flexible planning</b><span className="muted">Choose a package or request a trip built around your dates and budget.</span></div><div className="feature"><b>One point of contact</b><span className="muted">Coordinate stays, transfers and trip support with our team.</span></div></div></section>
  <section className="section about-section" id="about">
   <div className="about-copy">
    <div className="eyebrow" style={{color:"#b47a27"}}>About us</div>
    <h2>Plan your Himachal journey with Shiva Travels</h2>
    <p className="muted">Shiva Travels helps you discover Himachal Pradesh with thoughtfully planned packages, comfortable stays, reliable cabs and personalised itineraries. Tell us your dates and preferences, and our team will help you plan a trip that suits you.</p>
   </div>
   <div className="contact-card">
    <span className="pill">Contact us</span>
    <b>Speak with our travel team</b>
    <a className="phone-link" href={`tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER || "+919805631357"}`}>+91-9805631357</a>
    <a className="btn" href="/book">Send an enquiry</a>
   </div>
  </section>
  <Reviews/>
 </main><Footer/></>;
}
