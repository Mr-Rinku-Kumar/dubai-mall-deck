"use client";
import { useEffect, useRef, useState } from "react";

const paths = [
  { id:"leasing", n:"01", t:"Retail Leasing", sub:"Find your space", d:"Flagship, mid-tier, F&B, or pop-up — explore what's available and connect with our commercial leasing team.", c:"var(--gold)" },
  { id:"sponsorship", n:"02", t:"Sponsorship", sub:"Activate your brand", d:"Title partnerships, event sponsorships, and digital activations across a 111M-visitor platform.", c:"var(--gold-light)" },
  { id:"events", n:"03", t:"Events & Venues", sub:"Book a moment", d:"Concerts, conventions, product launches, and branded activations in the world's most extraordinary destination.", c:"rgba(201,168,76,0.8)" },
];

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState("leasing");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", company:"", message:"" });
  const cur = paths.find(p=>p.id===active)!;

  useEffect(()=>{
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        e.target.querySelectorAll(".fade-in").forEach((el,i)=>setTimeout(()=>el.classList.add("visible"),i*120));
      });
    },{ threshold:0.06 });
    if(ref.current) obs.observe(ref.current);
    return ()=>obs.disconnect();
  },[]);

  const inputS: React.CSSProperties = {
    width:"100%", background:"transparent", border:"none",
    borderBottom:"1px solid rgba(201,168,76,0.25)", padding:"14px 0",
    color:"#F8F4EE", fontSize:"clamp(13px,1.6vw,14px)", fontFamily:"'Jost',sans-serif",
    fontWeight:300, outline:"none", transition:"border-color 0.3s",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(form.name && form.email) setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} style={{ position:"relative", overflow:"hidden", display:"flex", flexDirection:"column" }}>
      {/* BG */}
      <div style={{ position:"absolute", inset:0 }}>
        <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1800&q=80" alt="Dubai" style={{ width:"100%", height:"100%", objectFit:"cover", opacity:0.12 }} />
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at center,rgba(10,10,10,0.5) 0%,rgba(10,10,10,0.97) 100%)" }} />
      </div>

      <div style={{ position:"relative", zIndex:1, maxWidth:"1280px", margin:"0 auto", padding:"clamp(60px,10vh,120px) var(--px)", width:"100%", flex:1 }}>

        {/* Header */}
        <div style={{ textAlign:"center", marginBottom:"clamp(40px,6vh,72px)" }}>
          <div className="fade-in section-label" style={{ marginBottom:"16px" }}>08 — Partner With Us</div>
          <h2 className="fade-in display-heading" style={{ fontSize:"clamp(36px,6vw,86px)" }}>
            Your Next Move<br/><em className="text-gold-gradient">Starts Here.</em>
          </h2>
          <p className="fade-in" style={{ maxWidth:"420px", margin:"20px auto 0", color:"rgba(248,244,238,0.45)", fontSize:"clamp(13px,1.7vw,15px)", lineHeight:1.7, fontWeight:300 }}>
            Whether you're leasing a flagship, activating a brand, or booking an event — the world's most visited mall is waiting.
          </p>
        </div>

        {/* Path selector */}
        <div className="fade-in" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:"1px", background:"rgba(201,168,76,0.08)", marginBottom:"1px" }}>
          {paths.map(p=>(
            <button key={p.id} onClick={()=>setActive(p.id)}
              style={{ background:active===p.id?"rgba(201,168,76,0.06)":"var(--charcoal)", border:"none",
                padding:"clamp(20px,3vw,28px)", cursor:"pointer", textAlign:"left",
                borderTop:active===p.id?`2px solid ${p.c}`:"2px solid transparent", transition:"all 0.3s" }}>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(24px,3.5vw,36px)", fontWeight:300,
                color:active===p.id?p.c:"rgba(201,168,76,0.18)", marginBottom:"4px" }}>{p.n}</div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"clamp(7px,1.2vw,9px)", letterSpacing:"0.18em", textTransform:"uppercase",
                color:active===p.id?p.c:"rgba(248,244,238,0.25)", marginBottom:"4px" }}>{p.sub}</div>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(16px,2vw,20px)", fontWeight:400,
                color:active===p.id?"#F8F4EE":"rgba(248,244,238,0.35)" }}>{p.t}</div>
            </button>
          ))}
        </div>

        {/* Content + Form */}
        <div className="grid-2" style={{ gap:"1px", background:"rgba(201,168,76,0.08)" }}>
          {/* Left */}
          <div style={{ background:"var(--charcoal)", padding:"clamp(28px,4vw,52px) clamp(20px,3vw,44px)", display:"flex", flexDirection:"column", justifyContent:"space-between", gap:"32px" }}>
            <div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(22px,3vw,36px)", fontWeight:400, color:"#F8F4EE", margin:"0 0 16px" }}>{cur.t}</h3>
              <p style={{ fontSize:"clamp(13px,1.6vw,15px)", color:"rgba(248,244,238,0.55)", fontWeight:300, lineHeight:1.7, margin:0 }}>{cur.d}</p>
            </div>

            <div style={{ borderTop:"1px solid rgba(201,168,76,0.1)", paddingTop:"28px" }}>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.25)", marginBottom:"16px" }}>Why Now</div>
              {["98% occupancy — spaces and slots are scarce","Dhs 1.5B expansion: 240 new opportunities","24% YoY rent growth shows sustained demand","111M visitors in 2024 — a new record"].map(pt=>(
                <div key={pt} style={{ display:"flex", gap:"12px", marginBottom:"10px" }}>
                  <div style={{ width:"3px", height:"3px", background:"var(--gold)", borderRadius:"50%", marginTop:"7px", flexShrink:0 }} />
                  <span style={{ fontSize:"clamp(12px,1.4vw,13px)", color:"rgba(248,244,238,0.4)", fontWeight:300 }}>{pt}</span>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div style={{ borderTop:"1px solid rgba(201,168,76,0.1)", paddingTop:"24px", display:"flex", flexDirection:"column", gap:"12px" }}>
              {[{l:"Commercial Team",v:"commercial@thedubaimall.com"},{l:"Events & Venues",v:"events@thedubaimall.com"},{l:"HQ",v:"Financial Centre Road, Downtown Dubai"}].map(c=>(
                <div key={c.l} style={{ display:"flex", gap:"12px", alignItems:"flex-start" }}>
                  <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(248,244,238,0.25)", minWidth:"90px", marginTop:"2px" }}>{c.l}</div>
                  <div style={{ fontSize:"12px", color:"rgba(248,244,238,0.5)", fontWeight:300 }}>{c.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div style={{ background:"var(--slate)", padding:"clamp(28px,4vw,52px) clamp(20px,3vw,44px)" }}>
            {submitted ? (
              <div style={{ height:"100%", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", textAlign:"center", gap:"16px" }}>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"56px", fontWeight:300, color:"var(--gold)" }}>✦</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(22px,3vw,32px)", fontWeight:400, color:"#F8F4EE" }}>Thank You, {form.name}.</h3>
                <p style={{ fontSize:"14px", color:"rgba(248,244,238,0.45)", fontWeight:300, maxWidth:"320px", lineHeight:1.7 }}>Our commercial team will reach out within 24 hours regarding your {cur.t.toLowerCase()} enquiry.</p>
              </div>
            ) : (
              <>
                <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"9px", letterSpacing:"0.2em", textTransform:"uppercase", color:"var(--gold)", marginBottom:"clamp(24px,4vh,36px)" }}>
                  {cur.t} Enquiry
                </div>
                <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:"clamp(20px,3vh,28px)" }}>
                  {[
                    { l:"Full Name *", k:"name", t:"text", ph:"Your name", req:true },
                    { l:"Email *", k:"email", t:"email", ph:"you@company.com", req:true },
                    { l:"Company", k:"company", t:"text", ph:"Brand or company name", req:false },
                  ].map(f=>(
                    <div key={f.k}>
                      <label style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.25)", display:"block", marginBottom:"4px" }}>{f.l}</label>
                      <input type={f.t} required={f.req} placeholder={f.ph}
                        value={(form as any)[f.k]}
                        onChange={e=>setForm({...form,[f.k]:e.target.value})}
                        style={inputS}
                        onFocus={e=>(e.target.style.borderBottomColor="var(--gold)")}
                        onBlur={e=>(e.target.style.borderBottomColor="rgba(201,168,76,0.25)")} />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.25)", display:"block", marginBottom:"4px" }}>Interest</label>
                    <div style={{ display:"flex", flexWrap:"wrap", gap:"8px", marginTop:"8px" }}>
                      {paths.map(p=>(
                        <button key={p.id} type="button" onClick={()=>setActive(p.id)}
                          style={{ border:`1px solid ${active===p.id?p.c:"rgba(201,168,76,0.18)"}`, background:"transparent",
                            color:active===p.id?p.c:"rgba(248,244,238,0.35)", fontFamily:"'Space Mono',monospace",
                            fontSize:"8px", letterSpacing:"0.15em", padding:"6px 12px", cursor:"pointer", textTransform:"uppercase", transition:"all 0.3s" }}>
                          {p.t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.25)", display:"block", marginBottom:"4px" }}>Message</label>
                    <textarea placeholder="Tell us about your plans..." rows={3}
                      value={form.message} onChange={e=>setForm({...form,message:e.target.value})}
                      style={{ ...inputS, resize:"vertical", borderBottom:"1px solid rgba(201,168,76,0.25)" }}
                      onFocus={e=>(e.target.style.borderBottomColor="var(--gold)")}
                      onBlur={e=>(e.target.style.borderBottomColor="rgba(201,168,76,0.25)")} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ marginTop:"4px" }}>
                    <span>Submit Enquiry →</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position:"relative", zIndex:1, borderTop:"1px solid rgba(201,168,76,0.08)", padding:"clamp(20px,4vh,32px) var(--px)", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"12px" }}>
        <div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(13px,1.8vw,16px)", fontWeight:300, color:"rgba(248,244,238,0.35)", letterSpacing:"0.1em" }}>THE DUBAI MALL</div>
          <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"7px", letterSpacing:"0.18em", color:"rgba(248,244,238,0.15)", marginTop:"2px" }}>An Emaar Property · Downtown Dubai · © 2025</div>
        </div>
        <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.12em", color:"rgba(248,244,238,0.15)" }}>World's Most Visited Shopping Destination</div>
      </div>
    </section>
  );
}
