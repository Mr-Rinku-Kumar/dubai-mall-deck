"use client";
import { useEffect, useRef } from "react";

const stats = [
  { n:"111M", l:"Annual Visitors", d:"A new world record set in 2024" },
  { n:"#1", l:"Most Visited Mall", d:"World's most visited retail destination" },
  { n:"60%+", l:"International Visitors", d:"Europe, Asia, GCC & beyond" },
  { n:"1.1M m²", l:"Total Gross Area", d:"Largest mall by total land area" },
  { n:"$40K+", l:"Avg. Visitor Income", d:"Premium affluent demographic" },
  { n:"Dhs 1.5B", l:"Active Expansion", d:"240 new retail & dining additions" },
];

const demogs = [
  { r:"Western Europe", p:20 },
  { r:"South Asia", p:17 },
  { r:"GCC Region", p:15 },
  { r:"CIS & E. Europe", p:14 },
  { r:"MENA", p:11 },
  { r:"Other", p:23 },
];

const locations = [
  { icon:"📍", t:"Downtown Dubai", d:"Next to Burj Khalifa — 19.5M Dubai tourists funnelled past your door every year." },
  { icon:"🚇", t:"Metro Connected", d:"Dubai Metro Red Line direct link. Zero friction access from the airport." },
  { icon:"✈️", t:"15 Min from DXB", d:"World's busiest airport. 90M+ passengers, many arriving to shop." },
  { icon:"🌍", t:"Global Hub", d:"2.5 billion people live within a 4-hour flight radius of Dubai." },
];

export default function WhySection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll(".fade-in").forEach((el, i) => setTimeout(() => el.classList.add("visible"), i*120));
        e.target.querySelectorAll(".stagger-children").forEach(el => el.classList.add("visible"));
        e.target.querySelectorAll(".demo-bar").forEach(bar => {
          setTimeout(() => { (bar as HTMLElement).style.width = (bar as HTMLElement).dataset.p + "%"; }, 500);
        });
      });
    }, { threshold:0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="why" ref={ref} style={{ background:"var(--charcoal)", position:"relative", overflow:"hidden" }}>
      {/* Decorative bg number */}
      <div style={{ position:"absolute", right:"-3%", top:"5%", fontFamily:"'Cormorant Garamond',serif",
        fontSize:"clamp(100px,20vw,300px)", fontWeight:300, color:"rgba(201,168,76,0.04)", lineHeight:1,
        userSelect:"none", pointerEvents:"none" }}>#1</div>

      <div style={{ maxWidth:"1280px", margin:"0 auto", padding:"clamp(60px,10vh,120px) var(--px)" }}>

        {/* Header */}
        <div className="fade-in" style={{ marginBottom:"clamp(40px,6vh,80px)" }}>
          <div className="section-label" style={{ marginBottom:"16px" }}>02 — The Opportunity</div>
          <h2 className="display-heading" style={{ fontSize:"clamp(32px,5vw,70px)", maxWidth:"640px" }}>
            Where the World<br/><em className="text-gold-gradient">Comes to Shop</em>
          </h2>
          <p style={{ maxWidth:"500px", marginTop:"20px", color:"rgba(248,244,238,0.55)", fontSize:"clamp(14px,1.8vw,16px)", lineHeight:1.7, fontWeight:300 }}>
            Adjacent to Burj Khalifa. Metro-connected. Sitting at the centre of the world's most dynamic city. The Dubai Mall is not a mall — it is the global crossroads of commerce, culture, and experience.
          </p>
        </div>

        {/* Stats grid */}
        <div className="stagger-children" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
          gap:"1px", background:"rgba(201,168,76,0.1)", border:"1px solid rgba(201,168,76,0.1)", marginBottom:"clamp(40px,6vh,80px)" }}>
          {stats.map(s => (
            <div key={s.l} className="stat-card" style={{ padding:"clamp(24px,3vw,40px) clamp(16px,2.5vw,32px)" }}>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(28px,3.5vw,50px)", fontWeight:300, color:"var(--gold-light)", lineHeight:1, marginBottom:"6px" }}>{s.n}</div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"clamp(8px,1.2vw,10px)", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.6)", marginBottom:"6px" }}>{s.l}</div>
              <div style={{ fontSize:"12px", color:"rgba(248,244,238,0.35)", fontWeight:300 }}>{s.d}</div>
            </div>
          ))}
        </div>

        {/* Demo + Location */}
        <div className="grid-2">
          <div className="fade-in">
            <div className="section-label" style={{ marginBottom:"24px" }}>Visitor Origins</div>
            <div style={{ display:"flex", flexDirection:"column", gap:"18px" }}>
              {demogs.map(d => (
                <div key={d.r}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
                    <span style={{ fontSize:"13px", color:"rgba(248,244,238,0.65)", fontWeight:300 }}>{d.r}</span>
                    <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"10px", color:"var(--gold)" }}>{d.p}%</span>
                  </div>
                  <div style={{ height:"1px", background:"rgba(201,168,76,0.12)", position:"relative" }}>
                    <div className="demo-bar" data-p={d.p} style={{ position:"absolute", left:0, top:0, height:"1px", background:"var(--gold)", width:"0%", transition:"width 1.2s cubic-bezier(0.4,0,0.2,1)" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="fade-in" style={{ transitionDelay:"0.2s" }}>
            <div className="section-label" style={{ marginBottom:"24px" }}>Location Advantage</div>
            <div style={{ display:"flex", flexDirection:"column", gap:"20px" }}>
              {locations.map(loc => (
                <div key={loc.t} style={{ display:"flex", gap:"16px", paddingBottom:"20px", borderBottom:"1px solid rgba(201,168,76,0.08)" }}>
                  <span style={{ fontSize:"18px", flexShrink:0, marginTop:"2px" }}>{loc.icon}</span>
                  <div>
                    <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"9px", letterSpacing:"0.15em", textTransform:"uppercase", color:"var(--gold)", marginBottom:"5px" }}>{loc.t}</div>
                    <p style={{ fontSize:"13px", color:"rgba(248,244,238,0.45)", fontWeight:300, margin:0, lineHeight:1.6 }}>{loc.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
