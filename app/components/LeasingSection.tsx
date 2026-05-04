"use client";
import { useEffect, useRef, useState } from "react";

const leasingPaths = [
  {
    id:"luxury", label:"Luxury Flagship",
    icon:"💎", color:"var(--gold)",
    size:"500–5,000 m²", rent:"AED 4,000–6,000/m²/yr", availability:"Limited — waitlist",
    tagline:"The pinnacle of retail real estate",
    desc:"Fashion Avenue's luxury corridor is the most sought-after retail address in the Middle East. Home to 200+ global maisons. Exclusive adjacencies. Unparalleled clientele.",
    benefits:["Direct adjacency to Burj Khalifa","60%+ international high-net-worth visitors","Dedicated fashion concierge services","Architecture-grade boutique buildouts","Private VIP shopping suites"],
  },
  {
    id:"midtier", label:"Mid-Tier Flagship",
    icon:"🏬", color:"var(--gold-light)",
    size:"200–2,000 m²", rent:"AED 2,000–3,500/m²/yr", availability:"Select spaces available",
    tagline:"High footfall, high conversion",
    desc:"Main mall and boulevard-facing units with the highest natural footfall in the region. Category-defining brands choose these positions to maximise walk-in traffic from 288,000 daily visitors.",
    benefits:["Main atrium and boulevard positions","288,000 average daily visitors","Full retail analytics dashboard","Co-op marketing participation","Flexible term structures"],
  },
  {
    id:"fnb", label:"F&B Concept",
    icon:"🍽️", color:"rgba(201,168,76,0.9)",
    size:"100–800 m²", rent:"AED 1,500–3,000/m²/yr", availability:"Active openings",
    tagline:"200+ outlets. Still growing.",
    desc:"With 6+ hour average dwell times and 200+ dining outlets, F&B remains the fastest-growing category. Fountain-view positions, food hall anchor spots, and standalone restaurant pads available.",
    benefits:["Dubai Fountain-view premium positions","6+ hour average customer dwell","Outdoor terrace opportunities","Food hall anchor spots","Turnkey build-out packages available"],
  },
  {
    id:"popup", label:"Pop-Up & Short-Term",
    icon:"⚡", color:"rgba(201,168,76,0.7)",
    size:"20–500 m²", rent:"Daily / Weekly / Monthly", availability:"Available now",
    tagline:"Test. Launch. Activate.",
    desc:"Flexible retail labs from daily pods to 3-month brand experiences. Ideal for new concept launches, seasonal campaigns, brand activations, and digital-native brands entering physical retail.",
    benefits:["Minimum 1-day commitment","Prime atrium and corridor positions","Full plug-and-play infrastructure","Brand launch PR and marketing support","Conversion to permanent space pathway"],
  },
];

export default function LeasingSection() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState("luxury");
  const current = leasingPaths.find(p=>p.id===active)!;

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

  return (
    <section id="leasing" ref={ref} style={{ background:"var(--obsidian)", overflow:"hidden" }}>
      <div style={{ maxWidth:"1280px", margin:"0 auto", padding:"clamp(60px,10vh,120px) var(--px)" }}>

        <div className="fade-in" style={{ marginBottom:"clamp(40px,6vh,64px)" }}>
          <div className="section-label" style={{ marginBottom:"16px" }}>Phase 2 · Leasing Paths</div>
          <h2 className="display-heading" style={{ fontSize:"clamp(30px,5vw,70px)" }}>
            Find Your<br/><em className="text-gold-gradient">Perfect Space.</em>
          </h2>
          <p style={{ maxWidth:"460px", marginTop:"20px", color:"rgba(248,244,238,0.5)", fontSize:"clamp(13px,1.7vw,15px)", lineHeight:1.7, fontWeight:300 }}>
            98% occupancy means availability is scarce. Whether you're launching a flagship, scaling a concept, or testing a new market — there's a leasing path for you.
          </p>
        </div>

        {/* Tab selector */}
        <div className="fade-in" style={{ display:"flex", gap:"0", borderBottom:"1px solid rgba(201,168,76,0.12)", marginBottom:"clamp(32px,4vh,48px)", overflowX:"auto", paddingBottom:"0" }}>
          {leasingPaths.map(p=>(
            <button key={p.id} onClick={()=>setActive(p.id)} className={`tab-btn ${active===p.id?"active":""}`}
              style={{ padding:"16px clamp(12px,2.5vw,28px)", marginRight:"2px" }}>
              {p.icon} {p.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid-2" style={{ gap:"clamp(24px,4vw,64px)", alignItems:"start" }}>
          {/* Left: details */}
          <div>
            <div style={{ borderTop:`2px solid ${current.color}`, paddingTop:"24px", marginBottom:"20px" }}>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"9px", letterSpacing:"0.2em", textTransform:"uppercase", color:current.color, marginBottom:"8px" }}>{current.tagline}</div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(24px,3.5vw,40px)", fontWeight:400, color:"#F8F4EE", margin:"0 0 16px" }}>{current.label}</h3>
              <p style={{ fontSize:"clamp(13px,1.6vw,15px)", color:"rgba(248,244,238,0.55)", fontWeight:300, lineHeight:1.7, margin:0 }}>{current.desc}</p>
            </div>

            {/* Key specs */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"1px", background:"rgba(201,168,76,0.08)", marginBottom:"24px" }}>
              {[{l:"Typical Size",v:current.size},{l:"Rental Guide",v:current.rent},{l:"Availability",v:current.availability}].map(s=>(
                <div key={s.l} className="stat-card" style={{ padding:"clamp(16px,2vw,22px) clamp(12px,1.5vw,18px)" }}>
                  <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"7px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.3)", marginBottom:"6px" }}>{s.l}</div>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(14px,1.8vw,18px)", fontWeight:300, color:"var(--gold-light)" }}>{s.v}</div>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.25)", marginBottom:"14px" }}>What's Included</div>
              {current.benefits.map(b=>(
                <div key={b} style={{ display:"flex", gap:"12px", marginBottom:"10px", alignItems:"flex-start" }}>
                  <div style={{ width:"4px", height:"4px", background:"var(--gold)", borderRadius:"50%", marginTop:"7px", flexShrink:0 }} />
                  <span style={{ fontSize:"clamp(12px,1.5vw,14px)", color:"rgba(248,244,238,0.5)", fontWeight:300, lineHeight:1.6 }}>{b}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop:"clamp(24px,3vh,36px)" }}>
              <a href="#contact" className="btn-primary"><span>Enquire About This Space →</span></a>
            </div>
          </div>

          {/* Right: visual + all paths summary */}
          <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
            {leasingPaths.map(p=>(
              <button key={p.id} onClick={()=>setActive(p.id)}
                style={{ background:active===p.id?"rgba(201,168,76,0.06)":"transparent",
                  border:`1px solid ${active===p.id?p.color:"rgba(201,168,76,0.12)"}`,
                  padding:"clamp(16px,2.5vw,24px) clamp(16px,2vw,24px)", textAlign:"left", cursor:"pointer",
                  transition:"all 0.3s", display:"flex", justifyContent:"space-between", alignItems:"center", gap:"12px" }}>
                <div style={{ display:"flex", gap:"12px", alignItems:"center" }}>
                  <span style={{ fontSize:"20px" }}>{p.icon}</span>
                  <div>
                    <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(16px,2vw,20px)", fontWeight:400,
                      color:active===p.id?"#F8F4EE":"rgba(248,244,238,0.5)", marginBottom:"3px" }}>{p.label}</div>
                    <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.1em", color:active===p.id?p.color:"rgba(248,244,238,0.25)" }}>{p.size}</div>
                  </div>
                </div>
                <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", color:active===p.id?p.color:"rgba(248,244,238,0.2)",
                  padding:"4px 10px", border:`1px solid ${active===p.id?p.color:"rgba(201,168,76,0.12)"}`, whiteSpace:"nowrap" }}>{p.availability}</div>
              </button>
            ))}

            {/* Why now box */}
            <div style={{ border:"1px solid rgba(201,168,76,0.15)", padding:"clamp(20px,3vw,28px)", marginTop:"8px", background:"rgba(201,168,76,0.03)" }}>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"var(--gold)", marginBottom:"14px" }}>Why Act Now</div>
              {["98% occupancy — competition is fierce","Dhs 1.5B expansion opening in phases","24% YoY rent growth reflects sustained demand","111M visitors in 2024 — new record"].map(pt=>(
                <div key={pt} style={{ display:"flex", gap:"10px", marginBottom:"9px" }}>
                  <div style={{ width:"3px", height:"3px", background:"var(--gold)", borderRadius:"50%", marginTop:"7px", flexShrink:0 }} />
                  <span style={{ fontSize:"12px", color:"rgba(248,244,238,0.4)", fontWeight:300 }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
