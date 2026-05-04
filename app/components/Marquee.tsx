"use client";
const items = ["111 Million Visitors","★","World's #1 Mall","★","98% Occupancy","★","1,200+ Stores","★","Downtown Dubai","★","Burj Khalifa District","★","Dhs 1.5B Expansion","★","200+ Dining Outlets","★","Olympic Ice Rink","★","World's Largest Aquarium","★","24% Rent Growth YoY","★"];
export default function Marquee() {
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow:"hidden", background:"var(--gold)", padding:"13px 0", zIndex:10, position:"relative" }}>
      <div className="marquee-track" style={{ display:"flex", whiteSpace:"nowrap" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ fontFamily:"'Space Mono',monospace", fontSize:"10px", letterSpacing:"0.15em", textTransform:"uppercase", color:"var(--obsidian)", padding:"0 24px" }}>{item}</span>
        ))}
      </div>
    </div>
  );
}
