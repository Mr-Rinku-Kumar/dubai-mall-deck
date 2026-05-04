"use client";
import { useEffect, useRef } from "react";

const eventTypes = [
  { icon:"🎵", t:"Concerts & Live Music", d:"A-list artists and touring acts at the outdoor Fountain Stage and indoor atrium spaces — captive audiences of 288,000 daily visitors." },
  { icon:"🏢", t:"Corporate Activations", d:"Product launches, press events, hospitality, and B2B showcases with the world's most visited mall as your backdrop." },
  { icon:"🎪", t:"Brand Experientials", d:"Pop-up installations, immersive campaigns, and property takeover moments across 1.1M sqm of premium real estate." },
  { icon:"🏆", t:"Sports & Competitions", d:"Ice hockey tournaments, skating championships, and spectator events at the Olympic Ice Rink with full broadcast infrastructure." },
  { icon:"🌟", t:"Celebrity & Influencer", d:"High-footfall moments for celebrity appearances, content creation, and viral social activations that reach far beyond the property." },
  { icon:"🛍️", t:"Shopping Festivals", d:"Dubai Shopping Festival, Dubai Food Festival, and seasonal mega-events drive record footfall spikes across the property." },
];

const tiers = [
  { t:"Title Partner", r:"111M+ impressions", d:"Naming rights to a key venue or event series. Dominant presence across the full property and all digital channels.", c:"var(--gold)" },
  { t:"Presenting Sponsor", r:"40M+ targeted reach", d:"Category-exclusive partnership with primary branding at designated events or entertainment zones.", c:"var(--gold-light)" },
  { t:"Associate Partner", r:"20M+ reach", d:"Branded presence at specific activations, dining zones, or attraction partnerships. Ideal for test-and-learn campaigns.", c:"rgba(201,168,76,0.7)" },
];

export default function EventsSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll(".fade-in").forEach((el,i) => setTimeout(()=>el.classList.add("visible"),i*110));
        e.target.querySelectorAll(".stagger-children").forEach(el=>el.classList.add("visible"));
      });
    },{ threshold:0.06 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  },[]);

  return (
    <section id="events" ref={ref} style={{ background:"var(--charcoal)", overflow:"hidden", position:"relative" }}>
      {/* Top hero image strip */}
      <div style={{ position:"relative", height:"clamp(180px,28vw,300px)", overflow:"hidden" }}>
        <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1800&q=80" alt="Events" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,rgba(17,17,17,0.3) 0%,rgba(17,17,17,1) 100%)" }} />
      </div>

      <div style={{ maxWidth:"1280px", margin:"0 auto", padding:"0 var(--px) clamp(60px,10vh,120px)" }}>
        <div className="fade-in" style={{ marginBottom:"clamp(40px,6vh,72px)" }}>
          <div className="section-label" style={{ marginBottom:"16px" }}>07 — Events & Platform</div>
          <h2 className="display-heading" style={{ fontSize:"clamp(30px,5vw,70px)", maxWidth:"640px" }}>
            A Platform,<br/><em className="text-gold-gradient">Not Just a Venue.</em>
          </h2>
          <p style={{ maxWidth:"480px", marginTop:"20px", color:"rgba(248,244,238,0.5)", fontSize:"clamp(14px,1.8vw,16px)", lineHeight:1.7, fontWeight:300 }}>
            288,000 daily visitors are your captive audience. Year-round programming turns a shopping destination into a global media platform. Your brand doesn't advertise here — it performs.
          </p>
        </div>

        {/* Event types */}
        <div className="stagger-children grid-3" style={{ marginBottom:"clamp(40px,6vh,72px)" }}>
          {eventTypes.map(ev=>(
            <div key={ev.t} className="stat-card" style={{ padding:"clamp(24px,3vw,36px) clamp(20px,2.5vw,28px)", background:"var(--obsidian)" }}>
              <div style={{ fontSize:"clamp(22px,3vw,28px)", marginBottom:"14px" }}>{ev.icon}</div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(18px,2vw,22px)", fontWeight:400, color:"#F8F4EE", margin:"0 0 10px" }}>{ev.t}</h3>
              <p style={{ fontSize:"clamp(12px,1.4vw,13px)", color:"rgba(248,244,238,0.45)", fontWeight:300, lineHeight:1.6, margin:0 }}>{ev.d}</p>
            </div>
          ))}
        </div>

        {/* Sponsorship tiers */}
        <div className="fade-in" style={{ marginBottom:"clamp(32px,5vh,48px)" }}>
          <div className="section-label" style={{ marginBottom:"24px" }}>Sponsorship Tiers</div>
          <div className="grid-3" style={{ background:"rgba(201,168,76,0.08)" }}>
            {tiers.map((tier,i)=>(
              <div key={tier.t} style={{ padding:"clamp(28px,4vw,44px) clamp(20px,3vw,32px)", background:"var(--charcoal)", borderTop:`2px solid ${tier.c}`, position:"relative", overflow:"hidden" }}>
                <div style={{ position:"absolute", top:0, right:0, width:"70px", height:"70px", background:`radial-gradient(circle at top right,${tier.c}18,transparent 70%)` }} />
                <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.25em", textTransform:"uppercase", color:tier.c, marginBottom:"10px" }}>Tier {i+1}</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(20px,2.5vw,28px)", fontWeight:400, color:"#F8F4EE", margin:"0 0 6px" }}>{tier.t}</h3>
                <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"10px", color:tier.c, marginBottom:"16px" }}>{tier.r}</div>
                <p style={{ fontSize:"clamp(12px,1.4vw,13px)", color:"rgba(248,244,238,0.45)", fontWeight:300, lineHeight:1.6, margin:0 }}>{tier.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pull quote + CTA */}
        <div className="fade-in" style={{ padding:"clamp(24px,3vw,40px)", border:"1px solid rgba(201,168,76,0.13)",
          display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"20px" }}>
          <div style={{ maxWidth:"640px" }}>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(15px,2vw,18px)", fontWeight:400, color:"rgba(248,244,238,0.65)", fontStyle:"italic", margin:0 }}>
              "The scale of audience access at The Dubai Mall is unmatched anywhere in the world."
            </p>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", color:"rgba(248,244,238,0.25)", marginTop:"10px" }}>— Emaar Properties</div>
          </div>
          <a href="#contact" className="btn-primary"><span>Book a Venue</span></a>
        </div>
      </div>
    </section>
  );
}
