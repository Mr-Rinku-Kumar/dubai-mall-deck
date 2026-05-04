"use client";
import { useEffect, useRef } from "react";

const brands = ["Louis Vuitton","Chanel","Gucci","Prada","Hermès","Cartier","Rolex","Dior","Valentino","Burberry","Bottega Veneta","Saint Laurent","Fendi","Givenchy","Bulgari","Tiffany & Co.","Van Cleef","Breguet"];

export default function LuxurySection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll(".fade-in").forEach((el,i) => setTimeout(()=>el.classList.add("visible"),i*150));
      });
    },{ threshold:0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  },[]);

  return (
    <section id="luxury" ref={ref} style={{ minHeight:"100vh", position:"relative", overflow:"hidden", display:"flex", alignItems:"center" }}>
      <div style={{ position:"absolute", inset:0 }}>
        <img src="/images/luxury.jpg" alt="Luxury" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right,rgba(10,10,10,0.97) 0%,rgba(10,10,10,0.7) 55%,rgba(10,10,10,0.25) 100%)" }} />
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 75% 50%,rgba(201,168,76,0.07) 0%,transparent 60%)" }} />
      </div>

      <div style={{ position:"relative", zIndex:10, maxWidth:"1280px", margin:"0 auto", padding:"clamp(80px,12vh,140px) var(--px)", width:"100%" }}>
        <div style={{ maxWidth:"600px" }}>
          <div className="fade-in section-label" style={{ marginBottom:"16px" }}>04 — Luxury & Fashion Avenue</div>
          <h2 className="fade-in display-heading" style={{ fontSize:"clamp(30px,5vw,70px)" }}>
            Where Luxury<br/><em className="shimmer-text">Lives Here</em>
          </h2>
          <p className="fade-in" style={{ marginTop:"20px", color:"rgba(248,244,238,0.6)", fontSize:"clamp(14px,1.8vw,16px)", lineHeight:1.7, fontWeight:300 }}>
            Fashion Avenue is the region's most prestigious luxury retail corridor — 200+ high-end international brands in architecturally stunning boutiques. Inspired by the grand avenues of Paris and Milan. Positioned for the world's most discerning shoppers.
          </p>

          <div className="fade-in grid-4" style={{ marginTop:"clamp(28px,4vh,44px)", maxWidth:"460px" }}>
            {[{v:"400K",u:"sq ft",l:"Fashion Avenue"},{v:"200+",u:"brands",l:"Luxury Tenants"},{v:"$40K+",u:"income",l:"Per Visitor"},{v:"60%",u:"intl",l:"Visitor Base"}].map(m=>(
              <div key={m.l} className="stat-card" style={{ padding:"clamp(14px,2vw,22px) clamp(12px,1.5vw,18px)" }}>
                <div style={{ display:"flex", alignItems:"baseline", gap:"3px" }}>
                  <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(18px,2.5vw,26px)", fontWeight:300, color:"var(--gold-light)" }}>{m.v}</span>
                  <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", color:"var(--gold)" }}>{m.u}</span>
                </div>
                <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"7px", letterSpacing:"0.15em", textTransform:"uppercase", color:"rgba(248,244,238,0.3)", marginTop:"3px" }}>{m.l}</div>
              </div>
            ))}
          </div>

          <div className="fade-in" style={{ marginTop:"clamp(24px,4vh,40px)" }}>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.25em", textTransform:"uppercase", color:"rgba(248,244,238,0.25)", marginBottom:"16px" }}>Key Tenants Include</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
              {brands.map(b=>(
                <span key={b} style={{ border:"1px solid rgba(201,168,76,0.22)", padding:"5px 12px", fontSize:"11px",
                  color:"rgba(248,244,238,0.55)", transition:"border-color 0.3s,color 0.3s", cursor:"default" }}
                  onMouseEnter={e=>{(e.target as HTMLElement).style.borderColor="var(--gold)";(e.target as HTMLElement).style.color="var(--gold)"}}
                  onMouseLeave={e=>{(e.target as HTMLElement).style.borderColor="rgba(201,168,76,0.22)";(e.target as HTMLElement).style.color="rgba(248,244,238,0.55)"}}
                >{b}</span>
              ))}
            </div>
          </div>

          <div className="fade-in" style={{ marginTop:"clamp(24px,4vh,40px)" }}>
            <a href="#leasing" className="btn-primary"><span>Luxury Leasing Enquiry</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
