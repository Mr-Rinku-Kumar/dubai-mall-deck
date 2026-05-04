"use client";
import { useEffect, useRef, useState } from "react";

const attractions = [
  { id:"01", n:"Dubai Aquarium & Underwater Zoo", tag:"10 Million Litres · 33,000 Creatures",
    d:"The world's largest acrylic panel — 32.88m wide. A 48-metre walk-through underwater tunnel. 140 shark species. Visible to every mall visitor from Level 2. The most powerful free-view spectacle in any retail environment on Earth.",
    stats:[{v:"10M L",l:"Tank Volume"},{v:"33K",l:"Creatures"},{v:"140+",l:"Shark Species"},{v:"48m",l:"Tunnel"}],
    video:"/videos/Aquarium.mp4" },
  { id:"02", n:"Dubai Ice Rink", tag:"Olympic-Sized · Year-Round",
    d:"Full Olympic-sized ice rink (60m × 30m) in a climate-controlled environment. Corporate events, hockey tournaments, DJ nights, figure skating, and private brand activations. Naming rights available.",
    stats:[{v:"60×30m",l:"Olympic Size"},{v:"Year-Round",l:"Operations"},{v:"DJ Nights",l:"Weekly Events"},{v:"Naming",l:"Rights Available"}],
    video:"/videos/icerink.mp4" },
  { id:"03", n:"VR Park — 30+ Experiences", tag:"Future of Entertainment",
    d:"A state-of-the-art virtual reality park with 30+ VR experiences across thrill rides, educational journeys, and branded immersive activations. A premier brand partnership platform.",
    stats:[{v:"30+",l:"VR Experiences"},{v:"All Ages",l:"Audience"},{v:"Brand",l:"Partnerships"},{v:"Immersive",l:"Activations"}],
    video:"/videos/vrpark.mp4" },
  { id:"04", n:"Reel Cinemas — 24 Screens", tag:"Region's Premier Cinema",
    d:"24-screen multiplex including IMAX and 4DX. An unparalleled entertainment anchor driving 3+ additional hours of dwell time and significant concession and F&B uplift.",
    stats:[{v:"24",l:"Screens"},{v:"IMAX+4DX",l:"Formats"},{v:"3h+",l:"Extra Dwell"},{v:"Premium",l:"Experience"}],
    video:"/videos/Cinemas.mp4" },
];

export default function EntertainmentSection() {
  const ref = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [loadedVideos, setLoadedVideos] = useState<boolean[]>(new Array(attractions.length).fill(false));

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll(".fade-in").forEach((el,i) => setTimeout(()=>el.classList.add("visible"),i*120));
      });
    },{ threshold:0.06 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  },[]);

  // Lazy load videos - SIMPLIFIED APPROACH
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !loadedVideos[index]) {
              // Set the video source directly
              video.src = attractions[index].video;
              video.load();
              video.play().catch(e => console.log("Auto-play prevented:", e));
              setLoadedVideos(prev => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
              observer.unobserve(video);
            }
          });
        },
        { threshold: 0.1, rootMargin: "50px" }
      );
      
      observer.observe(video);
      
      // Cleanup
      return () => {
        observer.unobserve(video);
      };
    });
  }, []); // Empty dependency array - run once on mount

  // Handle hover play/pause
  const handleMouseEnter = (video: HTMLVideoElement | null) => {
    if (video && video.src) {
      video.play().catch(e => console.log("Play failed:", e));
      if (video.style) video.style.transform = "scale(1.04)";
    }
  };

  const handleMouseLeave = (video: HTMLVideoElement | null) => {
    if (video && video.src) {
      video.pause();
      video.currentTime = 0;
      if (video.style) video.style.transform = "scale(1)";
    }
  };

  return (
    <section id="entertainment" ref={ref} style={{ background:"var(--obsidian)", overflow:"hidden" }}>
      <div style={{ maxWidth:"1280px", margin:"0 auto", padding:"clamp(60px,10vh,120px) var(--px)" }}>
        <div className="fade-in" style={{ marginBottom:"clamp(40px,6vh,72px)" }}>
          <div className="section-label" style={{ marginBottom:"16px" }}>06 — Attractions & Entertainment</div>
          <h2 className="display-heading" style={{ fontSize:"clamp(30px,5vw,70px)", maxWidth:"640px" }}>
            Beyond Shopping.<br/><em className="text-gold-gradient">A City Within a City.</em>
          </h2>
          <p style={{ maxWidth:"500px", marginTop:"20px", color:"rgba(248,244,238,0.5)", fontSize:"clamp(14px,1.8vw,16px)", lineHeight:1.7, fontWeight:300 }}>
            World-record-breaking attractions that no standalone retailer can replicate. This is the competitive moat.
          </p>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:"1px", background:"rgba(201,168,76,0.06)" }}>
          {attractions.map((a, i) => (
            <div key={a.id} className="fade-in" style={{gridTemplateColumns:"1fr 1fr", background:"var(--obsidian)", transitionDelay:`${i*0.1}s` }}>
              {/* video */}
              <div style={{ order:i%2===0?1:2, position:"relative", overflow:"hidden", minHeight:"clamp(200px,28vw,340px)", background:"#000" }}>
                <video
                  ref={el => { videoRefs.current[i] = el; }}
                  style={{ 
                    width:"100%", 
                    height:"100%", 
                    objectFit:"cover", 
                    position:"absolute", 
                    inset:0, 
                    transition:"transform 0.6s ease",
                    cursor: "pointer"
                  }}
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => handleMouseEnter(e.currentTarget)}
                  onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                />
                <div style={{ position:"absolute", inset:0, background:`linear-gradient(${i%2===0?"to right":"to left"},transparent 55%,var(--obsidian) 100%)` }} />
                <div style={{ position:"absolute", top:"20px", left:i%2===0?"20px":"auto", right:i%2===0?"auto":"20px",
                  fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(48px,8vw,80px)", fontWeight:300, color:"rgba(201,168,76,0.2)", lineHeight:1 }}>{a.id}</div>
                {!loadedVideos[i] && (
                  <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(0,0,0,0.7)", zIndex:10 }}>
                    <div style={{ width:"40px", height:"40px", border:"2px solid var(--gold)", borderTopColor:"transparent", borderRadius:"50%", animation:"spin 1s linear infinite" }} />
                  </div>
                )}
              </div>
              {/* content */}
              <div style={{ order:i%2===0?2:1, padding:"clamp(28px,4vw,56px) clamp(20px,3vw,44px)", display:"flex", flexDirection:"column", justifyContent:"center", background:"var(--charcoal)" }}>
                <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"clamp(7px,1.2vw,9px)", letterSpacing:"0.2em", color:"var(--gold)", marginBottom:"10px", textTransform:"uppercase" }}>{a.tag}</div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(18px,2.5vw,30px)", fontWeight:400, color:"#F8F4EE", margin:"0 0 14px", lineHeight:1.2 }}>{a.n}</h3>
                <p style={{ fontSize:"clamp(12px,1.5vw,14px)", color:"rgba(248,244,238,0.5)", fontWeight:300, lineHeight:1.7, margin:"0 0 24px" }}>{a.d}</p>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"1px", background:"rgba(201,168,76,0.08)" }}>
                  {a.stats.map(s=>(
                    <div key={s.l} className="stat-card" style={{ padding:"clamp(10px,1.5vw,14px) clamp(8px,1.2vw,12px)" }}>
                      <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(14px,1.8vw,18px)", fontWeight:300, color:"var(--gold-light)" }}>{s.v}</div>
                      <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"7px", letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(248,244,238,0.3)", marginTop:"2px" }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @media (max-width: 640px) {
          #entertainment div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          #entertainment [style*="order:"] { order: unset !important; }
        }
      `}</style>
    </section>
  );
}