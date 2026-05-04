"use client";
import { useEffect, useRef, useState } from "react";

const venues = [
  {
    id:"fountain", name:"Dubai Fountain Stage", icon:"💧",
    cap:"10,000+ outdoor", type:"Concerts · Festivals · Launch Events",
    img:"/images/Fountain.jpg",
    desc:"The world's largest choreographed fountain as your backdrop. An outdoor stage on the Burj Lake with the iconic Burj Khalifa and Dubai skyline. No other event venue on Earth offers this visual drama.",
    specs:[
      {l:"Capacity",v:"10,000+ standing"},
      {l:"Outdoor",v:"Burj Lake waterfront"},
      {l:"A/V Infrastructure",v:"Full production rig"},
      {l:"Notable Events",v:"New Year's Eve, DSF Opening"},
    ],
    best:["Large-scale concerts","Brand launch spectaculars","NYE & national celebrations","International touring acts"],
  },
  {
    id:"icerink", name:"Olympic Ice Rink", icon:"⛸️",
    cap:"2,000 seated", type:"Sports · Corporate · Entertainment",
    img:"/images/Icerink.jpg",
    desc:"Full Olympic-standard 60m × 30m ice surface available for exclusive hire. Ice resurfacing, AV system, LED scoreboards, and a dedicated sound system included. Naming rights available year-round.",
    specs:[
      {l:"Size",v:"60m × 30m (Olympic)"},
      {l:"Seating",v:"2,000 spectators"},
      {l:"Hire Window",v:"6AM–11PM (exclusive)"},
      {l:"Naming Rights",v:"Available — 1yr+"},
    ],
    best:["Corporate team events","Hockey tournaments","Brand-sponsored DJ nights","Skating galas & showcases"],
  },
  {
    id:"atrium", name:"Grand Atrium", icon:"🏛️",
    cap:"5,000+ visitors", type:"Exhibitions · Activations · Launches",
    img:"/images/Atrium.jpg",
    desc:"The Dubai Mall's vast multi-level Grand Atrium is the most photographed indoor retail space in the world. 288,000 daily visitors pass through this space — it is the ultimate high-impact brand stage.",
    specs:[
      {l:"Footfall",v:"288,000 daily"},
      {l:"Space",v:"Multi-level atrium"},
      {l:"LED Screens",v:"Full digital coverage"},
      {l:"Visibility",v:"360° from all floors"},
    ],
    best:["Brand takeovers & OOH","Product launch installations","Art & cultural exhibitions","Pop-up flagship stores"],
  },
  {
    id:"expo", name:"Expo & Convention Space", icon:"🎪",
    cap:"3,000+ seated / 8,000 standing", type:"Conventions · Trade Shows · Galas",
    img:"/images/Expo.jpg",
    desc:"Flexible, column-free convention and exhibition spaces designed for corporate events, trade shows, awards galas, and large-scale branded activations. Adjacent to hotels and integrated transport links.",
    specs:[
      {l:"Main Hall",v:"5,000 m²"},
      {l:"Breakout Rooms",v:"8 configurable rooms"},
      {l:"AV & Production",v:"Full in-house team"},
      {l:"Catering",v:"200+ F&B options on-site"},
    ],
    best:["B2B trade shows","Awards galas & dinners","Corporate conventions","Regional summits & forums"],
  },
];

export default function VenuesSection() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState("fountain");
  const v = venues.find(x=>x.id===active)!;

  useEffect(()=>{
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        e.target.querySelectorAll(".fade-in").forEach((el,i)=>setTimeout(()=>el.classList.add("visible"),i*110));
      });
    },{ threshold:0.06 });
    if(ref.current) obs.observe(ref.current);
    return ()=>obs.disconnect();
  },[]);

  return (
    <section id="venues" ref={ref} style={{ background:"var(--obsidian)", overflow:"hidden" }}>
      <div style={{ maxWidth:"1280px", margin:"0 auto", padding:"clamp(60px,10vh,120px) var(--px)" }}>

        <div className="fade-in" style={{ marginBottom:"clamp(40px,6vh,64px)" }}>
          <div className="section-label" style={{ marginBottom:"16px" }}>Phase 2 · Venue Modules</div>
          <h2 className="display-heading" style={{ fontSize:"clamp(30px,5vw,70px)" }}>
            Iconic Venues.<br/><em className="text-gold-gradient">Infinite Formats.</em>
          </h2>
          <p style={{ maxWidth:"460px", marginTop:"20px", color:"rgba(248,244,238,0.5)", fontSize:"clamp(13px,1.7vw,15px)", lineHeight:1.7, fontWeight:300 }}>
            From the world's largest fountain stage to a full Olympic ice rink — The Dubai Mall's event infrastructure is without parallel in any retail or mixed-use destination globally.
          </p>
        </div>

        {/* Venue selector cards */}
        <div className="fade-in" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:"1px", background:"rgba(201,168,76,0.08)", marginBottom:"clamp(32px,4vh,48px)" }}>
          {venues.map(ven=>(
            <button key={ven.id} onClick={()=>setActive(ven.id)}
              style={{ background:active===ven.id?"rgba(201,168,76,0.07)":"var(--charcoal)", border:"none",
                borderTop:active===ven.id?"2px solid var(--gold)":"2px solid transparent",
                padding:"clamp(16px,2.5vw,28px) clamp(12px,2vw,20px)", textAlign:"left", cursor:"pointer", transition:"all 0.3s" }}>
              <div style={{ fontSize:"clamp(18px,2.5vw,24px)", marginBottom:"8px" }}>{ven.icon}</div>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(14px,1.8vw,18px)", fontWeight:400, color:active===ven.id?"#F8F4EE":"rgba(248,244,238,0.45)", marginBottom:"4px" }}>{ven.name}</div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"7px", letterSpacing:"0.15em", textTransform:"uppercase", color:active===ven.id?"var(--gold)":"rgba(248,244,238,0.2)" }}>{ven.cap}</div>
            </button>
          ))}
        </div>

        {/* Venue detail */}
        <div className="grid-2" style={{ gap:"1px", background:"rgba(201,168,76,0.06)" }}>
          {/* Image */}
          <div style={{ position:"relative", overflow:"hidden", minHeight:"clamp(240px,35vw,420px)" }}>
            <img src={v.img} alt={v.name} style={{ width:"100%", height:"100%", objectFit:"cover", position:"absolute", inset:0 }} />
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(10,10,10,0.7) 0%,transparent 60%)" }} />
            <div style={{ position:"absolute", bottom:"24px", left:"24px" }}>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.18em", textTransform:"uppercase", color:"var(--gold)", marginBottom:"6px" }}>{v.type}</div>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(18px,2.5vw,28px)", fontWeight:400, color:"#F8F4EE" }}>{v.name}</div>
            </div>
          </div>

          {/* Info */}
          <div style={{ background:"var(--charcoal)", padding:"clamp(28px,4vw,52px) clamp(20px,3vw,44px)", display:"flex", flexDirection:"column", justifyContent:"space-between", gap:"24px" }}>
            <div>
              <p style={{ fontSize:"clamp(13px,1.6vw,15px)", color:"rgba(248,244,238,0.55)", fontWeight:300, lineHeight:1.7, marginBottom:"24px" }}>{v.desc}</p>

              {/* Specs */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1px", background:"rgba(201,168,76,0.08)", marginBottom:"24px" }}>
                {v.specs.map(sp=>(
                  <div key={sp.l} className="stat-card" style={{ padding:"clamp(12px,2vw,18px) clamp(10px,1.5vw,16px)" }}>
                    <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"7px", letterSpacing:"0.15em", textTransform:"uppercase", color:"rgba(248,244,238,0.25)", marginBottom:"5px" }}>{sp.l}</div>
                    <div style={{ fontSize:"clamp(12px,1.6vw,14px)", color:"rgba(248,244,238,0.7)", fontWeight:300 }}>{sp.v}</div>
                  </div>
                ))}
              </div>

              {/* Best for */}
              <div>
                <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.25)", marginBottom:"12px" }}>Best For</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
                  {v.best.map(b=>(
                    <span key={b} style={{ border:"1px solid rgba(201,168,76,0.2)", padding:"4px 12px", fontSize:"11px", color:"rgba(248,244,238,0.5)", fontFamily:"'Space Mono',monospace" }}>{b}</span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
              <a href="#contact" className="btn-primary"><span>Book This Venue →</span></a>
              <a href="#contact" className="btn-ghost">Request Deck</a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #venues .grid-2-venue { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
