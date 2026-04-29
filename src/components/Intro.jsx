import { useState, useEffect, useRef } from "react";
import { NAVY, FM, FD } from "../theme";
import Stars from "./Stars";

const WORDS = ["GAUTHAM", "GAME DESIGNER", "GAMER"];
const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#@$%&";

function useGlitchCycle() {
  const [wordIdx, setWordIdx] = useState(0);
  const [display, setDisplay] = useState(WORDS[0]);
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const cycle = setInterval(() => {
      setGlitching(true);
      const target = WORDS[(wordIdx + 1) % WORDS.length];
      let frame = 0;
      const totalFrames = 18;

      const scramble = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const resolved = Math.floor(progress * target.length);
        const scrambled = target
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < resolved) return ch;
            return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
          })
          .join("");

        setDisplay(scrambled);

        if (frame >= totalFrames) {
          clearInterval(scramble);
          setDisplay(target);
          setGlitching(false);
          setWordIdx((prev) => (prev + 1) % WORDS.length);
        }
      }, 45);
    }, 2200);

    return () => clearInterval(cycle);
  }, [wordIdx]);

  return { display, glitching };
}

export default function Intro({ onEnter }) {
  const { display, glitching } = useGlitchCycle();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let progress = 0;
    let done = false;

    const onWheel = (e) => {
      if (done) return;
      e.preventDefault();
      progress = Math.min(1, Math.max(0, progress + e.deltaY / 600));
      setScrollProgress(progress);
      if (progress >= 1) {
        done = true;
        setLeaving(true);
        setTimeout(onEnter, 700);
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e) => { touchStartY = e.touches[0].clientY; };
    const onTouchMove = (e) => {
      if (done) return;
      e.preventDefault();
      const delta = touchStartY - e.touches[0].clientY;
      progress = Math.min(1, Math.max(0, progress + delta / 300));
      touchStartY = e.touches[0].clientY;
      setScrollProgress(progress);
      if (progress >= 1) {
        done = true;
        setLeaving(true);
        setTimeout(onEnter, 700);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: false });
    window.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [onEnter]);

  const scale = 1 + scrollProgress * 0.12;
  const opacity = 1 - scrollProgress * 1.4;
  const blur = scrollProgress * 8;

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: NAVY.bg,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        overflow: "hidden",
        opacity: leaving ? 0 : 1,
        transition: leaving ? "opacity 0.6s ease" : "none",
      }}
    >
      <Stars />

      {/* vignette */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        background: `radial-gradient(ellipse at center, transparent 30%, ${NAVY.bgDeep} 100%)`,
      }} />

      {/* big glitch text */}
      <div
        style={{
          position: "relative", zIndex: 2, textAlign: "center",
          transform: `scale(${scale})`,
          opacity: Math.max(0, opacity),
          filter: `blur(${blur}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FD,
            fontSize: "clamp(3.5rem, 10vw, 9rem)",
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: NAVY.text,
            textTransform: "uppercase",
            lineHeight: 1,
            minWidth: "10ch",
            textAlign: "center",
            textShadow: glitching
              ? `3px 0 0 rgba(255,0,80,0.75), -3px 0 0 ${NAVY.accent}`
              : "none",
            transition: "text-shadow 0.05s",
          }}
        >
          {display}
        </div>

        {/* accent underline */}
        <div
          style={{
            margin: "1.5rem auto 0",
            height: "2px",
            width: glitching ? "60%" : "40%",
            background: NAVY.accent,
            boxShadow: `0 0 12px ${NAVY.accent}`,
            transition: "width 0.15s ease",
          }}
        />
      </div>

      {/* scroll hint */}
      <div
        style={{
          position: "fixed", bottom: "2.5rem", left: "50%",
          transform: "translateX(-50%)", zIndex: 2,
          display: "flex", flexDirection: "column",
          alignItems: "center", gap: "10px",
          opacity: Math.max(0, 1 - scrollProgress * 3),
        }}
      >
        <span style={{ fontFamily: FM, fontSize: "0.58rem", color: NAVY.textMuted, letterSpacing: "0.2em" }}>
          SCROLL TO ENTER
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: "3px", alignItems: "center" }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: "10px", height: "10px",
                borderRight: `1.5px solid ${NAVY.accent}`,
                borderBottom: `1.5px solid ${NAVY.accent}`,
                transform: "rotate(45deg)",
                opacity: 0,
                animation: `chevronFade 1.4s ease ${i * 0.18}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      {/* scroll progress bar */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, height: "2px", background: NAVY.border, zIndex: 2 }}>
        <div
          style={{
            height: "100%",
            width: `${scrollProgress * 100}%`,
            background: NAVY.accent,
            boxShadow: `0 0 10px ${NAVY.accent}`,
            transition: "width 0.05s linear",
          }}
        />
      </div>

      {/* corner labels */}
      <div style={{ position: "fixed", top: 20, left: 24, fontFamily: FM, fontSize: "0.58rem", color: NAVY.textMuted, letterSpacing: "0.14em", zIndex: 2 }}>
        GAUTHAM_C // PORTFOLIO
      </div>
      <div style={{ position: "fixed", top: 20, right: 24, fontFamily: FM, fontSize: "0.58rem", color: NAVY.textMuted, letterSpacing: "0.1em", zIndex: 2 }}>
        {new Date().getFullYear()}
      </div>
    </div>
  );
}
