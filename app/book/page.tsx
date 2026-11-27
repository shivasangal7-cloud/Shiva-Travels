"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { samplePackages } from "@/lib/data";

function BookPageContent() {
 const params=useSearchParams();
 const [status,setStatus]=useState("");
 const [busy,setBusy]=useState(false);
 const [form,setForm]=useState({name:"",email:"",phone:"",destination:"",travel_date:"",travelers:"2",budget:"",type:"Package + hotel",notes:""});
 const selected=samplePackages.find(p=>p.slug===params.get("package"));
 function update(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>){setForm({...form,[e.target.name]:e.target.value});}
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setStatus("");
  try { const res=await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,destination:form.destination||selected?.destination||"",package_name:selected?.name||""})});
   const data=await res.json(); if(!res.ok) throw new Error(data.error||"Could not submit enquiry."); setStatus("Thanks! Your enquiry has been received. Our team will contact you to confirm availability and pricing."); setForm({...form,name:"",email:"",phone:"",notes:""});
  } catch(err){setStatus(err instanceof Error?err.message:"Something went wrong.");} finally{setBusy(false);}
 }
 return <><Header/><main className="container"><div className="form-wrap"><div className="eyebrow" style={{color:"#b47a27"}}>Let's plan your journey</div><h1 style={{color:"#173f35",fontSize:34}}>Request a trip quote</h1><p className="muted">Share your travel details and our team will call you to discuss availability, final pricing and booking confirmation. You can also call us directly.</p>
 {selected&&<div className="notice">Selected package: <b>{selected.name}</b> · {selected.price_per_person} per person</div>}
 <div className="notice">Prefer speaking directly? <a style={{fontWeight:800,textDecoration:"underline"}} href={`tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER || "+919805631357"}`}>Call Shiva Travels</a>. No online payment is required.</div><form onSubmit={submit}><div className="form-grid">
  <label className="field">Full name<input required name="name" value={form.name} onChange={update} placeholder="Your name"/></label>
  <label className="field">Email ID<input type="email" required name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label>
  <label className="field">Mobile number<input required name="phone" value={form.phone} onChange={update} placeholder="+91"/></label>
  <label className="field">Destination<select name="destination" value={form.destination||selected?.destination||""} onChange={update}><option value="">Choose destination</option>{["Manali","Shimla","Dharamshala","Dalhousie","Spiti Valley","Kinnaur","Bir Billing","Custom / multiple places"].map(x=><option key={x}>{x}</option>)}</select></label>
  <label className="field">Travel date<input type="date" required name="travel_date" min={new Date().toISOString().slice(0,10)} value={form.travel_date} onChange={update}/></label>
  <label className="field">Number of travellers<input type="number" min="1" max="50" required name="travelers" value={form.travelers} onChange={update}/></label>
  <label className="field">What do you need?<select name="type" value={form.type} onChange={update}><option>Package + hotel</option><option>Hotel only</option><option>Cab / transport only</option><option>Custom itinerary</option></select></label>
 </div><label className="field">Additional requirements<textarea name="notes" rows={4} value={form.notes} onChange={update} placeholder="Hotel category, pickup point, children, preferences..."/></label>
 <button className="btn" disabled={busy} type="submit">{busy?"Submitting...":"Send enquiry"}</button>{status&&<div className="notice" role="status">{status}</div>}</form>
 </div></main><Footer/></>;
}

export default function BookPage() {
 return <Suspense fallback={null}><BookPageContent/></Suspense>;
}
