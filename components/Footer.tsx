export default function Footer() {
 const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+91-9805631357";
 const callPhone = process.env.NEXT_PUBLIC_PHONE_NUMBER || "+91-9805631357";
 return <footer className="footer"><div className="container" style={{display:"flex",justifyContent:"space-between",gap:25,flexWrap:"wrap"}}>
  <div><div style={{fontSize:22,fontWeight:850}}>SHIVA TRAVELS</div><p className="muted">Your local connection to the Himalayas.</p></div>
  <div><b>Plan your Himachal escape</b><p className="muted">Packages · Hotels · Cabs · Custom itineraries</p><p className="muted">Phone: <a href={`tel:${callPhone}`}>+91-9805631357</a></p><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><a className="btn secondary" href={`tel:${callPhone}`}>Call our team</a><a className="btn secondary" href={`https://wa.me/${phone}?text=Hello%20Shiva%20Travels%2C%20I%20want%20to%20plan%20a%20trip.`}>WhatsApp enquiry</a></div></div>
 </div></footer>;
}
