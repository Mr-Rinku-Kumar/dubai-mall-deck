"use client";
import { useEffect, useState, useRef, useCallback, useMemo } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [counts, setCounts] = useState({ v: 0, s: 0, o: 0 });
  const [videoIndex, setVideoIndex] = useState(0);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const animationFrameRef = useRef<number>();

  // Memoize videos array
  const videos = useMemo(
    () => ["/videos/hero.mp4", "/videos/hero1.mp4", "/videos/hero2.mp4"],
    []
  );

  // Optimize initial load with requestAnimationFrame
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const t = setTimeout(() => setLoaded(true), 200);
      return () => clearTimeout(t);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Optimized counter animation with requestAnimationFrame
  useEffect(() => {
    if (!loaded) return;
    
    let startTime: number | null = null;
    const duration = 2000; // 2 seconds
    const targetValues = { v: 111, s: 1200, o: 98 };
    
    const animateCounters = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      
      // Easing function
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      
      setCounts({
        v: Math.round(easeOutCubic * targetValues.v),
        s: Math.round(easeOutCubic * targetValues.s),
        o: Math.round(easeOutCubic * targetValues.o),
      });
      
      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animateCounters);
      }
    };
    
    animationFrameRef.current = requestAnimationFrame(animateCounters);
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [loaded]);

  // Memoize video end handler
  const handleVideoEnd = useCallback(() => {
    setVideoIndex((prev) => (prev + 1) % videos.length);
  }, [videos.length]);

  // Optimized video loading with better error handling
  useEffect(() => {
    const currentVideo = videoRef.current;
    if (!currentVideo) return;

    // Clean up previous observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    // Use IntersectionObserver with better options
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && currentVideo) {
            // Preload video when in viewport
            currentVideo.preload = "metadata";
            
            // Only load and play if not already playing
            if (currentVideo.readyState === 0) {
              currentVideo.load();
            }
            
            const playPromise = currentVideo.play();
            if (playPromise !== undefined) {
              playPromise.catch((error) => {
                // Autoplay was prevented - handle gracefully
                if (error.name === 'NotAllowedError') {
                  console.log('Autoplay prevented, user interaction required');
                }
              });
            }
          }
        });
      },
      { 
        rootMargin: "200px",
        threshold: 0.1 // Start loading when 10% visible
      }
    );
    
    observerRef.current.observe(currentVideo);
    
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
      if (currentVideo) {
        currentVideo.pause();
        currentVideo.src = "";
        currentVideo.load();
      }
    };
  }, [videoIndex]); // Re-run when video changes

  // Optimize video load event
  const handleVideoCanPlay = useCallback(() => {
    setVideoLoaded(true);
  }, []);

  // Preload next video using video element instead of link preload
  useEffect(() => {
    if (videos[videoIndex + 1]) {
      const preloadVideo = document.createElement('video');
      preloadVideo.preload = 'auto';
      preloadVideo.src = videos[videoIndex + 1];
      preloadVideo.load();
      
      // Optional: Clean up after loading
      const cleanup = () => {
        preloadVideo.src = '';
        preloadVideo.load();
      };
      
      return cleanup;
    }
  }, [videoIndex, videos]);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
        willChange: "transform", // Performance hint
      }}
    >
      {/* Video BG - Added loading optimization */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <video
          key={videoIndex}
          ref={videoRef}
          src={videos[videoIndex]}
          autoPlay
          muted
          playsInline
          preload="metadata" // Changed from "none" for better UX
          onEnded={handleVideoEnd}
          onCanPlay={handleVideoCanPlay}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%) scale(1.2)",
            width: "100vw",
            height: "56.25vw",
            minHeight: "100vh",
            minWidth: "177.78vh",
            border: "none",
            pointerEvents: "none",
            objectFit: "cover",
            willChange: "transform", // Performance optimization
          }}
          loading="eager" // Prioritize video loading
        />

        {/* Optimized overlays - Reduced paint complexity */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.55) 35%, rgba(10,10,10,0.15) 65%, rgba(10,10,10,0.5) 100%)",
            pointerEvents: "none", // Prevent interaction
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to right, rgba(10,10,10,0.5) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Centre headline - Added transform optimization */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%,-50%) ${loaded ? 'scale(1)' : 'scale(0.98)'}`,
          textAlign: "center",
          width: "90%",
          maxWidth: "900px",
          opacity: loaded ? 1 : 0,
          transition: "opacity 1.2s cubic-bezier(0.2, 0.9, 0.4, 1.1) 0.3s, transform 1.2s cubic-bezier(0.2, 0.9, 0.4, 1.1) 0.3s",
          pointerEvents: "none",
          willChange: "opacity, transform",
        }}
      >
        <div className="section-label" style={{ marginBottom: "20px", opacity: 0.8 }}>
          Downtown Dubai · Burj Khalifa District
        </div>

        <h1
          className="display-heading text-gold-gradient"
          style={{ 
            fontSize: "clamp(40px, 9vw, 120px)", 
            lineHeight: 0.95,
            fontFeatureSettings: "'kern' 1", // Better font rendering
          }}
        >
          The World's
          <br />
          <em style={{ fontStyle: "italic" }}>Greatest</em>
          <br />
          Destination
        </h1>

        <div
          style={{
            width: "60px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, var(--gold, #c9a84c), transparent)",
            margin: "28px auto",
          }}
        />

        <p
          style={{
            fontWeight: 300,
            fontSize: "clamp(13px, 2vw, 16px)",
            color: "rgba(248,244,238,0.65)",
            lineHeight: 1.7,
            maxWidth: "460px",
            margin: "0 auto",
          }}
        >
          111 million visitors in 2024 — more than New York City.
          <br />
          One address. Infinite possibilities.
        </p>
      </div>

      {/* Bottom bar - Memoized stats */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "0 var(--px, 20px) clamp(24px, 5vh, 48px)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 1s cubic-bezier(0.2, 0.9, 0.4, 1.1) 1s, transform 1s cubic-bezier(0.2, 0.9, 0.4, 1.1) 1s",
          willChange: "opacity, transform",
        }}
      >
        <div style={{ display: "flex", gap: "clamp(20px, 4vw, 48px)", flexWrap: "wrap" }}>
          {[
            { v: `${counts.v}M`, l: "Annual Visitors", s: "Record 2024" },
            { v: `${counts.s}+`, l: "Retail Stores", s: "Global Brands" },
            { v: `${counts.o}%`, l: "Occupancy Rate", s: "Q4 2025" },
          ].map((st) => (
            <div key={st.l} style={{ willChange: "transform" }}>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(24px, 4vw, 44px)",
                  fontWeight: 300,
                  color: "var(--gold-light, #e2c28b)",
                  lineHeight: 1,
                }}
              >
                {st.v}
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "clamp(7px, 1.2vw, 9px)",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(248,244,238,0.5)",
                  marginTop: "4px",
                }}
              >
                {st.l}
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "8px",
                  color: "var(--gold, #c9a84c)",
                  opacity: 0.7,
                  marginTop: "2px",
                }}
              >
                {st.s}
              </div>
            </div>
          ))}
        </div>

        <div
          className="scroll-indicator"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "8px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(248,244,238,0.3)",
            }}
          >
            Explore
          </span>
          <div
            style={{
              width: "1px",
              height: "36px",
              background: "linear-gradient(to bottom, rgba(201,168,76,0.6), transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}