"use client";
import { useEffect, useRef } from "react";

const categories = [
  { c:"Fashion & Apparel", n:"300+", brands:["Zara","H&M","Mango","Ralph Lauren","GAP","Banana Republic","Massimo Dutti"] },
  { c:"Luxury & Designer", n:"200+", brands:["Louis Vuitton","Gucci","Prada","Hermès","Cartier","Rolex","Chanel"] },
  { c:"Electronics & Tech", n:"60+", brands:["Apple","Samsung","Sony","Bose","Bang & Olufsen"] },
  { c:"Beauty & Wellness", n:"120+", brands:["Sephora","MAC","Kiehl's","L'Occitane","Rituals","NARS"] },
];

const highlights = [
  { img:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80", l:"Fashion Avenue", d:"400,000 sq ft of curated flagship luxury retail — Dubai's answer to Avenue Montaigne." },
  { img:"https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=80", l:"The Boulevard", d:"Grand indoor promenade with flagship stores, experiential retail, and high-dwell activation zones." },
  { img:"https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80", l:"Pop-Up Zones", d:"Premium flex spaces for limited-time brand activations, concept launches, and seasonal campaigns." },
];

export default function RetailSection() {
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
    <section id="retail" ref={ref} style={{ background:"var(--obsidian)", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", left:0, top:"50%", width:"250px", height:"250px",
        background:"radial-gradient(circle,rgba(201,168,76,0.05) 0%,transparent 70%)", transform:"translateY(-50%)", pointerEvents:"none" }} />

      <div style={{ maxWidth:"1280px", margin:"0 auto", padding:"clamp(60px,10vh,120px) var(--px)" }}>
        <div className="grid-2" style={{ gap:"clamp(32px,5vw,80px)", alignItems:"start" }}>
          {/* Left */}
          <div>
            <div className="fade-in section-label" style={{ marginBottom:"16px" }}>03 — Retail</div>
            <h2 className="fade-in display-heading" style={{ fontSize:"clamp(30px,4.5vw,64px)" }}>
              1,200+ Stores.<br/><em className="text-gold-gradient">One Address.</em>
            </h2>
            <p className="fade-in" style={{ marginTop:"20px", color:"rgba(248,244,238,0.55)", fontSize:"clamp(14px,1.8vw,16px)", lineHeight:1.7, fontWeight:300, maxWidth:"440px" }}>
              From luxury flagships to category-defining mid-market brands, The Dubai Mall offers an unmatched retail ecosystem. With 98% occupancy and 24% YoY rent growth, demand consistently outstrips supply.
            </p>

            <div className="fade-in grid-4" style={{ marginTop:"clamp(28px,4vh,48px)" }}>
              {[{v:"98%",l:"Occupancy"},{v:"24%",l:"YoY Rent Growth"},{v:"AED 3–5K",l:"Prime Rent/m²"},{v:"240",l:"New Stores Coming"}].map(m=>(
                <div key={m.l} className="stat-card" style={{ padding:"clamp(16px,2vw,24px) clamp(12px,1.5vw,20px)" }}>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(20px,2.5vw,30px)", fontWeight:300, color:"var(--gold-light)" }}>{m.v}</div>
                  <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.15em", textTransform:"uppercase", color:"rgba(248,244,238,0.35)", marginTop:"4px" }}>{m.l}</div>
                </div>
              ))}
            </div>

            <div className="fade-in" style={{ marginTop:"clamp(24px,4vh,40px)", display:"flex", gap:"12px", flexWrap:"wrap" }}>
              <a href="#leasing" className="btn-primary"><span>Explore Leasing</span></a>
              <a href="#leasing" className="btn-ghost">Pop-Up Spaces</a>
            </div>
          </div>

          {/* Right: categories */}
          <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
            {categories.map((cat,i) => (
              <div key={cat.c} className="fade-in stat-card" style={{ padding:"clamp(18px,2.5vw,28px) clamp(16px,2vw,28px)", transitionDelay:`${i*0.1}s` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"12px" }}>
                  <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(248,244,238,0.35)" }}>{cat.c}</div>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(20px,2.5vw,28px)", fontWeight:300, color:"var(--gold)" }}>{cat.n}</div>
                </div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
                  {cat.brands.map(b=>(
                    <span key={b} style={{ border:"1px solid rgba(201,168,76,0.18)", padding:"3px 9px", fontSize:"10px", color:"rgba(248,244,238,0.45)", fontFamily:"'Space Mono',monospace" }}>{b}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image strip */}
        <div className="grid-3" style={{ marginTop:"clamp(40px,6vh,72px)" }}>
          {highlights.map((h,i) => (
            <div key={h.l} className="fade-in card-lift" style={{ position:"relative", height:"clamp(220px,28vw,320px)", overflow:"hidden", transitionDelay:`${i*0.15}s` }}>
              <img src={h.img} alt={h.l} style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform 0.6s ease" }}
                onMouseEnter={e=>(e.currentTarget.style.transform="scale(1.05)")}
                onMouseLeave={e=>(e.currentTarget.style.transform="scale(1)")} />
              <div className="img-overlay" />
              <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"clamp(16px,2.5vw,28px)" }}>
                <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"var(--gold)", marginBottom:"6px" }}>{h.l}</div>
                <p style={{ fontSize:"12px", color:"rgba(248,244,238,0.7)", margin:0, fontWeight:300, lineHeight:1.5 }}>{h.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
