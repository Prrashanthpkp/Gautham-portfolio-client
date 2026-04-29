import { useState, useEffect } from "react";
import { NAVY, FM } from "../theme";

export default function AnimatedSkillBar({ sk, index }) {
  const segs = 18;
  const filled = Math.round((sk.level / 100) * segs);
  const [activeSegs, setActiveSegs] = useState(0);
  const [displayVal, setDisplayVal] = useState(0);

  useEffect(() => {
    const delay = index * 200;
    const timer = setTimeout(() => {
      let s = 0;
      const t = setInterval(() => {
        s++;
        setActiveSegs(s);
        setDisplayVal(Math.round((s / segs) * sk.level));
        if (s >= filled) {
          clearInterval(t);
          setDisplayVal(sk.level);
        }
      }, 40);
      return () => clearInterval(t);
    }, delay);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        marginBottom: "1.2rem",
        opacity: 0,
        animation: `fadeSlideIn 0.3s ease ${index * 0.2}s forwards`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
        <span style={{ fontFamily: FM, fontSize: "0.62rem", color: NAVY.textSub }}>
          [{sk.cat}] {sk.name}
        </span>
        <span
          style={{
            fontFamily: FM, fontSize: "0.6rem",
            color: NAVY.accent, minWidth: "28px", textAlign: "right",
          }}
        >
          {displayVal}
        </span>
      </div>

      <div style={{ display: "flex", gap: "2px" }}>
        {Array.from({ length: segs }).map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1, height: "5px",
              background: i < activeSegs ? NAVY.accent : NAVY.border,
              opacity: i < activeSegs ? (0.3 + (i / segs) * 0.7) : 1,
              transition: "background 0.08s",
            }}
          />
        ))}
      </div>
    </div>
  );
}
