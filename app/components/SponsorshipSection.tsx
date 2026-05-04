"use client";
import { useEffect, useRef, useState } from "react";

const tiers = [
  {
    id:"title", tier:"Title Partner", icon:"👑", color:"var(--gold)", reach:"111M+ Impressions",
    price:"By Negotiation", desc:"The highest level of brand integration at The Dubai Mall. Naming rights to a key venue or annual event series. Total saturation across physical and digital touchpoints.",
    assets:["Venue / event naming rights","Category exclusivity across property","Tier 1 digital integration (app, screens, website)","Premier LED billboard placement","VIP hospitality programme","Annual brand impact report","Co-produced content with Emaar Media"],
    audience:"Ultra-premium, global brands seeking MENA market leadership",
  },
  {
    id:"presenting", tier:"Presenting Sponsor", icon:"⭐", color:"var(--gold-light)", reach:"40M+ Targeted Reach",
    price:"AED 2M–8M", desc:"Category-exclusive event or entertainment zone sponsorship. Primary logo placement, branded content, and dedicated activation space within The Dubai Mall's entertainment circuit.",
    assets:["Category exclusivity for event / zone","Primary logo across event collateral","Branded activation zone (50–200 m²)","Social media co-promotion package","On-site brand ambassador deployment","Post-event analytics and reach report"],
    audience:"Aspirational consumer brands targeting affluent MENA shoppers",
  },
  {
    id:"associate", tier:"Associate Partner", icon:"🤝", color:"rgba(201,168,76,0.8)", reach:"20M+ Reach",
    price:"AED 500K–2M", desc:"Brand presence at specific activations, dining zones, or attraction partnerships. Ideal for test-and-learn campaigns, regional launches, and brands entering the Dubai market.",
    assets:["Co-branded event presence","Secondary logo placement","Digital screen package","Social mention & tagging agreement","Footfall traffic data access","Brand visibility report"],
    audience:"Regional and international brands building UAE brand equity",
  },
];

const audienceData = [
  { l:"18–34", p:38, c:"var(--gold)" },
  { l:"35–49", p:35, c:"var(--gold-light)" },
  { l:"50–64", p:18, c:"rgba(201,168,76,0.6)" },
  { l:"65+", p:9, c:"rgba(201,168,76,0.3)" },
];

export default function SponsorshipSection() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState("title");
  const current = tiers.find(t=>t.id===active)!;

  useEffect(()=>{
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        e.target.querySelectorAll(".fade-in").forEach((el,i)=>setTimeout(()=>el.classList.add("visible"),i*120));
        e.target.querySelectorAll(".aud-bar").forEach(bar=>{
          setTimeout(()=>{(bar as HTMLElement).style.height=(bar as HTMLElement).dataset.p+"%";},600);
        });
      });
    },{ threshold:0.06 });
    if(ref.current) obs.observe(ref.current);
    return ()=>obs.disconnect();
  },[]);

  return (
    <section id="sponsorship" ref={ref} style={{ background:"var(--charcoal)", overflow:"hidden" }}>
      <div style={{ maxWidth:"1280px", margin:"0 auto", padding:"clamp(60px,10vh,120px) var(--px)" }}>

        <div className="fade-in" style={{ marginBottom:"clamp(40px,6vh,64px)" }}>
          <div className="section-label" style={{ marginBottom:"16px" }}>Phase 2 · Sponsorship Module</div>
          <h2 className="display-heading" style={{ fontSize:"clamp(30px,5vw,70px)" }}>
            Activate at<br/><em className="text-gold-gradient">Global Scale.</em>
          </h2>
          <p style={{ maxWidth:"460px", marginTop:"20px", color:"rgba(248,244,238,0.5)", fontSize:"clamp(13px,1.7vw,15px)", lineHeight:1.7, fontWeight:300 }}>
            With 111M visitors, The Dubai Mall is one of the world's most powerful brand activation platforms. Choose your tier. Define your audience. Drive measurable impact.
          </p>
        </div>

        {/* Platform stats */}
        <div className="fade-in" style={{ gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:"1px", background:"rgba(201,168,76,0.1)", marginBottom:"clamp(40px,6vh,64px)", border:"1px solid rgba(201,168,76,0.1)" }}>
          {[
            {v:"288K",l:"Daily Visitors",s:"avg. 2025"},
            {v:"6.2h",l:"Avg. Dwell Time",s:"Premium engagement"},
            {v:"160+",l:"Nationalities",s:"True global reach"},
            {v:"$40K+",l:"Avg. Income",s:"High-net-worth audience"},
            {v:"60%",l:"International",s:"Non-UAE residents"},
            {v:"45M+",l:"Social Impressions",s:"Emaar monthly reach"},
          ].map(s=>(
            <div key={s.l} className="stat-card" style={{ padding:"clamp(20px,2.5vw,32px) clamp(14px,2vw,24px)" }}>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:300, color:"var(--gold-light)", marginBottom:"5px" }}>{s.v}</div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(248,244,238,0.5)", marginBottom:"3px" }}>{s.l}</div>
              <div style={{ fontSize:"11px", color:"rgba(248,244,238,0.25)", fontWeight:300 }}>{s.s}</div>
            </div>
          ))}
        </div>

        {/* Tiers + Audience */}
        <div className="grid-2" style={{ gap:"clamp(32px,5vw,64px)", alignItems:"start" }}>
          {/* Left: tier detail */}
          <div>
            {/* Tab */}
            <div className="fade-in" style={{ display:"flex", gap:"0", borderBottom:"1px solid rgba(201,168,76,0.12)", marginBottom:"clamp(24px,4vh,36px)", overflowX:"auto" }}>
              {tiers.map(t=>(
                <button key={t.id} onClick={()=>setActive(t.id)} className={`tab-btn ${active===t.id?"active":""}`}
                  style={{ padding:"14px clamp(10px,2vw,24px)" }}>
                  {t.icon} {t.tier}
                </button>
              ))}
            </div>

            <div style={{ borderTop:`2px solid ${current.color}`, paddingTop:"24px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:"12px", marginBottom:"16px" }}>
                <div>
                  <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:current.color, marginBottom:"6px" }}>{current.reach}</div>
                  <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(22px,3vw,36px)", fontWeight:400, color:"#F8F4EE", margin:0 }}>{current.tier}</h3>
                </div>
                <div style={{ border:`1px solid ${current.color}`, padding:"8px 16px", fontFamily:"'Space Mono',monospace", fontSize:"10px", color:current.color }}>{current.price}</div>
              </div>

              <p style={{ fontSize:"clamp(13px,1.6vw,15px)", color:"rgba(248,244,238,0.55)", fontWeight:300, lineHeight:1.7, marginBottom:"24px" }}>{current.desc}</p>
              <p style={{ fontSize:"11px", color:"rgba(248,244,238,0.3)", fontWeight:300, fontStyle:"italic", marginBottom:"24px" }}>Best for: {current.audience}</p>

              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.25)", marginBottom:"12px" }}>Package Includes</div>
              {current.assets.map(a=>(
                <div key={a} style={{ display:"flex", gap:"12px", marginBottom:"9px", alignItems:"flex-start" }}>
                  <div style={{ width:"4px", height:"4px", background:current.color, borderRadius:"50%", marginTop:"7px", flexShrink:0 }} />
                  <span style={{ fontSize:"clamp(12px,1.5vw,13px)", color:"rgba(248,244,238,0.5)", fontWeight:300, lineHeight:1.6 }}>{a}</span>
                </div>
              ))}

              <div style={{ marginTop:"28px" }}>
                <a href="#contact" className="btn-primary"><span>Enquire About Sponsorship →</span></a>
              </div>
            </div>
          </div>

          {/* Right: audience profile */}
          <div className="fade-in" style={{ transitionDelay:"0.2s" }}>
            <div className="section-label" style={{ marginBottom:"24px" }}>Audience Profile</div>

            {/* Age chart */}
            <div style={{ border:"1px solid rgba(201,168,76,0.12)", padding:"clamp(20px,3vw,32px)", marginBottom:"20px" }}>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.3)", marginBottom:"24px" }}>Age Distribution</div>
              <div style={{ display:"flex", gap:"12px", alignItems:"flex-end", height:"120px", marginBottom:"12px" }}>
                {audienceData.map(d=>(
                  <div key={d.l} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:"8px", height:"100%" }}>
                    <div style={{ width:"100%", flex:1, display:"flex", alignItems:"flex-end" }}>
                      <div className="aud-bar" data-p={d.p} style={{ width:"100%", height:"0%", background:d.c, transition:"height 1.2s cubic-bezier(0.4,0,0.2,1)", minWidth:"24px" }} />
                    </div>
                    <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", color:"rgba(248,244,238,0.35)" }}>{d.l}</div>
                    <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"9px", color:d.c }}>{d.p}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Profile cards */}
            {[
              { l:"Gender Split", v:"52% Male · 48% Female" },
              { l:"Top Nationalities", v:"UAE, Saudi, UK, India, Russia, US" },
              { l:"Avg. Basket Size", v:"AED 850+ per visit" },
              { l:"Visit Frequency", v:"3.2x per month (residents)" },
              { l:"Digital Penetration", v:"94% smartphone users" },
            ].map(row=>(
              <div key={row.l} style={{ display:"flex", justifyContent:"space-between", padding:"12px 0", borderBottom:"1px solid rgba(201,168,76,0.08)" }}>
                <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"9px", letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(248,244,238,0.3)" }}>{row.l}</span>
                <span style={{ fontSize:"clamp(11px,1.5vw,13px)", color:"rgba(248,244,238,0.65)", fontWeight:300 }}>{row.v}</span>
              </div>
            ))}

            {/* Digital touchpoints */}
            <div style={{ marginTop:"20px", border:"1px solid rgba(201,168,76,0.12)", padding:"clamp(16px,2.5vw,24px)" }}>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"var(--gold)", marginBottom:"12px" }}>Digital Touchpoints</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
                {["Dubai Mall App","In-Mall LED Network","Social Media","Emaar Website","Email Database","Digital Screens"].map(t=>(
                  <span key={t} style={{ border:"1px solid rgba(201,168,76,0.2)", padding:"4px 10px", fontSize:"10px", color:"rgba(248,244,238,0.45)", fontFamily:"'Space Mono',monospace" }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
