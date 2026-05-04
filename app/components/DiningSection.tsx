"use client";
import { useEffect, useRef } from "react";

const zones = [
  { n:"Fountain Views Dining", t:"Premium Dining", d:"Restaurants with front-row seats to the Dubai Fountain — the world's largest choreographed water show.", img:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" },
  { n:"Chinatown at Dubai Mall", t:"Cultural Destination", d:"Sprawling East Asian food hall, premium spa, immersive cultural retail and authentic dining experiences.", img:"https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&q=80" },
  { n:"The Grand Food Hall", t:"Casual Dining", d:"50+ global casual concepts serving 160+ nationalities. Something for every taste, budget, and craving.", img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80" },
  { n:"Fine Dining Strip", t:"Signature Restaurants", d:"Celebrity chef concepts, regional flagships, and internationally acclaimed brands. Premium destination dining.", img:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80" },
];

export default function DiningSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll(".fade-in").forEach((el,i) => setTimeout(()=>el.classList.add("visible"),i*130));
      });
    },{ threshold:0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  },[]);

  return (
    <section id="dining" ref={ref} style={{ background:"var(--charcoal)", overflow:"hidden" }}>
      <div style={{ maxWidth:"1280px", margin:"0 auto", padding:"clamp(60px,10vh,120px) var(--px)" }}>

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:"clamp(40px,6vh,72px)", flexWrap:"wrap", gap:"24px" }}>
          <div>
            <div className="fade-in section-label" style={{ marginBottom:"16px" }}>05 — Dining & Lifestyle</div>
            <h2 className="fade-in display-heading" style={{ fontSize:"clamp(30px,4.5vw,64px)" }}>
              200+ Outlets.<br/><em className="text-gold-gradient">Every Craving.</em>
            </h2>
          </div>
          <p className="fade-in" style={{ maxWidth:"360px", color:"rgba(248,244,238,0.5)", fontSize:"clamp(13px,1.7vw,15px)", lineHeight:1.7, fontWeight:300 }}>
            Dining at The Dubai Mall is not an afterthought. With 6+ hour average dwell times, food and beverage is a destination force in its own right.
          </p>
        </div>

        {/* Grid */}
        <div className="grid-2" style={{ gap:"1px", background:"rgba(201,168,76,0.08)" }}>
          {zones.map((z,i) => (
            <div key={z.n} className="fade-in card-lift" style={{ position:"relative", height:"clamp(240px,32vw,380px)", overflow:"hidden", transitionDelay:`${i*0.1}s` }}>
              <img src={z.img} alt={z.n} style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform 0.6s ease" }}
                onMouseEnter={e=>(e.currentTarget.style.transform="scale(1.04)")}
                onMouseLeave={e=>(e.currentTarget.style.transform="scale(1)")} />
              <div className="img-overlay" />
              <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"clamp(20px,3vw,32px)" }}>
                <span style={{ display:"inline-block", border:"1px solid var(--gold)", color:"var(--gold)", fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.18em", textTransform:"uppercase", padding:"3px 9px", marginBottom:"10px" }}>{z.t}</span>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(18px,2.5vw,24px)", fontWeight:400, color:"#F8F4EE", margin:"0 0 6px" }}>{z.n}</h3>
                <p style={{ fontSize:"12px", color:"rgba(248,244,238,0.6)", margin:0, fontWeight:300, lineHeight:1.5 }}>{z.d}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stats */}
        <div className="fade-in" style={{ display:"flex", justifyContent:"space-around", flexWrap:"wrap", gap:"24px",
          padding:"clamp(32px,5vh,60px) 0 0", borderTop:"1px solid rgba(201,168,76,0.12)", marginTop:"clamp(32px,5vh,60px)" }}>
          {[{v:"200+",l:"F&B Outlets"},{v:"6h+",l:"Avg Dwell Time"},{v:"160+",l:"Nationalities Served"},{v:"Dubai Fountain",l:"Premium View Asset"}].map(s=>(
            <div key={s.l} style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(24px,3.5vw,36px)", fontWeight:300, color:"var(--gold-light)" }}>{s.v}</div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.35)", marginTop:"5px" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
