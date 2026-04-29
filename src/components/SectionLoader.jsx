import { useState, useEffect } from "react";
import { NAVY, FM } from "../theme";
import { LOADER_MSGS } from "../data/content";

export default function SectionLoader({ id, onDone }) {
  const [lines, setLines] = useState(0);
  const msgs = LOADER_MSGS[id] || LOADER_MSGS.about;

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setLines(i);
      if (i >= msgs.length) {
        clearInterval(t);
        setTimeout(onDone, 320);
      }
    }, 270);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        display: "flex", flexDirection: "column",
        justifyContent: "center", height: "60vh", padding: "3rem",
      }}
    >
      {msgs.slice(0, lines).map((m, i) => (
        <div
          key={i}
          style={{
            fontFamily: FM,
            fontSize: "0.68rem",
            letterSpacing: "0.12em",
            marginBottom: "12px",
            color: i === lines - 1 && lines < msgs.length ? NAVY.accent : NAVY.textMuted,
            animation: "fadeSlideIn 0.2s ease forwards",
          }}
        >
          <span
            style={{
              color: i < lines - 1 || lines === msgs.length ? NAVY.accentDim : NAVY.accent,
              marginRight: "10px",
            }}
          >
            {i < lines - 1 || lines === msgs.length ? "✓" : ">"}
          </span>
          {m}
        </div>
      ))}

      {/* progress bar */}
      <div style={{ marginTop: "1.5rem", width: "260px", height: "2px", background: NAVY.border }}>
        <div
          style={{
            height: "100%",
            background: NAVY.accent,
            width: `${(lines / msgs.length) * 100}%`,
            transition: "width 0.25s ease",
            boxShadow: `0 0 10px ${NAVY.accent}`,
          }}
        />
      </div>
    </div>
  );
}
