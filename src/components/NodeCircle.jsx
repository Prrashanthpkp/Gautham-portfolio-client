import { useState, useEffect } from "react";
import { NAVY, FM, FD } from "../theme";

export default function NodeCircle({ node, cx, cy, active, onClick }) {
  const [hovered, setHovered] = useState(false);
  const [vw, setVw] = useState(window.innerWidth);

  useEffect(() => {
    const fn = () => setVw(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const r = node.size;
  const scanR = r + 16;
  const circ = 2 * Math.PI * scanR;
  const lit = hovered || active === node.id;

  return (
    <g
      transform={`translate(${cx},${cy})`}
      style={{ cursor: "pointer" }}
      onClick={() => onClick(node.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ambient glow ring */}
      <circle
        r={r + 22} fill="none" stroke={NAVY.accent} strokeWidth="0.5"
        opacity={hovered ? 0.18 : 0.05}
        style={{ transition: "opacity 0.4s" }}
      />

      {/* spinning scan arcs on hover */}
      {hovered && (
        <>
          <circle
            r={scanR} fill="none" stroke={NAVY.accent} strokeWidth="1.2"
            strokeDasharray={`${circ * 0.22} ${circ * 0.78}`} opacity="0.85"
            style={{ animation: "spin 1.4s linear infinite", transformOrigin: "0 0" }}
          />
          <circle
            r={r + 8} fill="none" stroke={NAVY.accentDim} strokeWidth="0.6"
            strokeDasharray={`${circ * 0.08} ${circ * 0.92}`} opacity="0.5"
            style={{ animation: "spinR 2.2s linear infinite", transformOrigin: "0 0" }}
          />
        </>
      )}

      {/* main circle */}
      <circle
        r={r}
        fill={lit ? NAVY.surfaceHigh : NAVY.surface}
        stroke={lit ? NAVY.accent : NAVY.border}
        strokeWidth={lit ? 1.2 : 0.5}
        style={{ transition: "fill 0.3s, stroke 0.3s, stroke-width 0.3s" }}
      />

      {/* label */}
      <text
        textAnchor="middle" dominantBaseline="middle"
        y={node.primary ? -6 : 0}
        fill={lit ? NAVY.accent : NAVY.text}
        style={{
          fontFamily: FD,
          fontSize: node.primary ? 13 : 10,
          fontWeight: 700,
          letterSpacing: "0.12em",
          transition: "fill 0.3s",
          userSelect: "none",
        }}
      >
        {node.label}
      </text>

      {/* sub-label for center node — hidden on very small screens */}
      {node.primary && vw >= 380 && (
        <text
          textAnchor="middle" dominantBaseline="middle" y={10}
          fill={NAVY.textSub}
          style={{ fontFamily: FM, fontSize: 7, letterSpacing: "0.08em", userSelect: "none" }}
        >
          {node.sub}
        </text>
      )}
    </g>
  );
}