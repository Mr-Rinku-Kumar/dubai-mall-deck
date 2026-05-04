"use client";
import { useEffect, useState } from "react";

const sections = [
  { id:"hero", label:"Home" },
  { id:"why", label:"Why Us" },
  { id:"retail", label:"Retail" },
  { id:"luxury", label:"Luxury" },
  { id:"dining", label:"Dining" },
  { id:"entertainment", label:"Entertainment" },
  { id:"events", label:"Events" },
  { id:"leasing", label:"Leasing" },
  { id:"sponsorship", label:"Sponsorship" },
  { id:"venues", label:"Venues" },
  { id:"contact", label:"Partner" },
];

export default function Nav() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const found = sections.find(s => {
        const el = document.getElementById(s.id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 140 && r.bottom > 140;
      });
      if (found) setActive(found.id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(10,10,10,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.1)" : "1px solid transparent",
        padding: "14px var(--px)",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px",
        transition: "background 0.4s, border-color 0.4s",
      }}>
        <button onClick={() => scrollTo("hero")} style={{ background:"none",border:"none",cursor:"pointer",padding:0,flexShrink:0 }}>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(13px,2vw,17px)", fontWeight:400, letterSpacing:"0.08em", color:"#F8F4EE", lineHeight:1 }}>THE DUBAI MALL</div>
          <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"7px", letterSpacing:"0.2em", color:"var(--gold)", marginTop:"2px", opacity:0.75 }}>DOWNTOWN DUBAI · EST. 2008</div>
        </button>

        {/* Desktop links */}
        <div className="desktop-nav" style={{ display:"flex", gap:"clamp(10px,1.5vw,22px)", alignItems:"center", overflow:"hidden", flex:1, justifyContent:"center" }}>
          {sections.slice(1,-1).map(s => (
            <button key={s.id} onClick={() => scrollTo(s.id)}
              className={`nav-link ${active === s.id ? "active" : ""}`}
              style={{ fontSize:"9px" }}>
              {s.label}
            </button>
          ))}
        </div>

        <div style={{ display:"flex", gap:"8px", alignItems:"center", flexShrink:0 }}>
          {/* Partner With Us button - sirf mobile par hide hoga */}
          <button 
            onClick={() => scrollTo("contact")} 
            className="btn-primary partner-btn"
            style={{ 
              fontSize:"9px", 
              padding:"9px 18px"
            }}>
            <span>Partner With Us</span>
          </button>
          
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            style={{ background:"none", border:"1px solid rgba(201,168,76,0.3)", padding:"9px 10px", cursor:"pointer", display:"flex", flexDirection:"column", gap:"4px", flexShrink:0 }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ width:"18px", height:"1px", background:"var(--gold)",
                transform: menuOpen ? (i===0?"rotate(45deg) translate(3px,5px)":i===1?"scaleX(0)":"rotate(-45deg) translate(3px,-5px)") : "none",
                transition:"transform 0.3s, opacity 0.3s", opacity: (menuOpen && i===1) ? 0 : 1 }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className="mobile-menu" style={{
        position:"fixed", top:"58px", left:0, right:0, zIndex:99,
        background:"rgba(10,10,10,0.98)", backdropFilter:"blur(20px)",
        borderBottom:"1px solid rgba(201,168,76,0.08)",
        maxHeight: menuOpen ? "80vh" : "0",
        overflow:"hidden auto",
        transition:"maxHeight 0.4s cubic-bezier(0.4,0,0.2,1)",
      }}>
        <div style={{ padding:"8px var(--px) 20px" }}>
          {sections.map(s => (
            <button key={s.id} onClick={() => scrollTo(s.id)}
              style={{ background:"none", border:"none", borderBottom:"1px solid rgba(201,168,76,0.06)",
                padding:"14px 0", width:"100%", textAlign:"left", cursor:"pointer",
                fontFamily:"'Jost',sans-serif", fontSize:"13px", letterSpacing:"0.1em", textTransform:"uppercase",
                color: active===s.id ? "var(--gold)" : "rgba(248,244,238,0.55)",
                transition:"color 0.3s" }}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        /* Sirf mobile view par button hide hoga */
        @media (max-width: 768px) {
          .partner-btn {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}