"use client";
import { useEffect, useState, useRef } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [counts, setCounts] = useState({ v: 0, s: 0, o: 0 });
  const videoRef = useRef<HTMLVideoElement>(null); // Add the correct type here

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    let step = 0;
    const steps = 80;
    const timer = setInterval(() => {
      step++;
      const e = 1 - Math.pow(1 - step / steps, 3);
      setCounts({ v: Math.round(e * 111), s: Math.round(e * 1200), o: Math.round(e * 98) });
      if (step >= steps) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, [loaded]);

  // Lazy load video
  useEffect(() => {
    if (!videoRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const video = entry.target as HTMLVideoElement; // Cast to HTMLVideoElement
            video.load();
            video.play().catch(() => {});
            observer.disconnect();
          }
        });
      },
      { rootMargin: "200px" }
    );
    observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" style={{ position:"relative", height:"100vh", display:"flex", flexDirection:"column", justifyContent:"flex-end", overflow:"hidden" }}>
      {/* Video BG */}
      <div style={{ position:"absolute", inset:0, overflow:"hidden" }}>
        <video
          ref={videoRef}
          src="/videos/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%) scale(1.2)",
            width:"100vw", height:"56.25vw", minHeight:"100vh", minWidth:"177.78vh", border:"none", pointerEvents:"none", objectFit:"cover" }}
        />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(10,10,10,1) 0%,rgba(10,10,10,0.55) 35%,rgba(10,10,10,0.15) 65%,rgba(10,10,10,0.5) 100%)" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right,rgba(10,10,10,0.5) 0%,transparent 60%)" }} />
      </div>

      {/* Centre headline */}
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", textAlign:"center", width:"90%", maxWidth:"900px",
        opacity: loaded?1:0, transition:"opacity 1.2s ease 0.3s", pointerEvents:"none" }}>
        <div className="section-label" style={{ marginBottom:"20px", opacity:0.8 }}>Downtown Dubai · Burj Khalifa District</div>
        <h1 className="display-heading text-gold-gradient" style={{ fontSize:"clamp(40px,9vw,120px)", lineHeight:0.95 }}>
          The World's<br/><em style={{fontStyle:"italic"}}>Greatest</em><br/>Destination
        </h1>
        <div style={{ width:"60px", height:"1px", background:"linear-gradient(90deg,transparent,var(--gold),transparent)", margin:"28px auto" }} />
        <p style={{ fontWeight:300, fontSize:"clamp(13px,2vw,16px)", color:"rgba(248,244,238,0.65)", lineHeight:1.7, maxWidth:"460px", margin:"0 auto" }}>
          111 million visitors in 2024 — more than New York City.<br/>One address. Infinite possibilities.
        </p>
      </div>

      {/* Bottom bar */}
      <div style={{ position:"relative", zIndex:10, padding:"0 var(--px) clamp(24px,5vh,48px)",
        display:"flex", alignItems:"flex-end", justifyContent:"space-between", flexWrap:"wrap", gap:"16px",
        opacity:loaded?1:0, transform:loaded?"translateY(0)":"translateY(20px)", transition:"opacity 1s ease 1s, transform 1s ease 1s" }}>
        <div style={{ display:"flex", gap:"clamp(20px,4vw,48px)", flexWrap:"wrap" }}>
          {[
            { v:`${counts.v}M`, l:"Annual Visitors", s:"Record 2024" },
            { v:`${counts.s}+`, l:"Retail Stores", s:"Global Brands" },
            { v:`${counts.o}%`, l:"Occupancy Rate", s:"Q4 2025" },
          ].map(st => (
            <div key={st.l}>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(24px,4vw,44px)", fontWeight:300, color:"var(--gold-light)", lineHeight:1 }}>{st.v}</div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"clamp(7px,1.2vw,9px)", letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(248,244,238,0.5)", marginTop:"4px" }}>{st.l}</div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", color:"var(--gold)", opacity:0.7, marginTop:"2px" }}>{st.s}</div>
            </div>
          ))}
        </div>
        <div className="scroll-indicator" style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"8px" }}>
          <span style={{ fontFamily:"'Space Mono',monospace", fontSize:"8px", letterSpacing:"0.25em", textTransform:"uppercase", color:"rgba(248,244,238,0.3)" }}>Explore</span>
          <div style={{ width:"1px", height:"36px", background:"linear-gradient(to bottom,rgba(201,168,76,0.6),transparent)" }} />
        </div>
      </div>
    </section>
  );
}