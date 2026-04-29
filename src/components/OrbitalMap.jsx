import { useState, useEffect, useRef } from "react";
import { NAVY, FM } from "../theme";
import { NODES } from "../data/content";
import Stars from "./Stars";
import NodeCircle from "./NodeCircle";
import ContentPanel from "./ContentPanel";

export default function OrbitalMap() {
  const [active, setActive] = useState(null);
  const [drifts, setDrifts] = useState(() =>
    NODES.map(() => ({
      dx: 0, dy: 0,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }))
  );
  const animRef = useRef();
  const svgRef = useRef();
  const [vw, setVw] = useState(window.innerWidth);
  const [vh, setVh] = useState(window.innerHeight);

  useEffect(() => {
    const fn = () => { setVw(window.innerWidth); setVh(window.innerHeight); };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  useEffect(() => {
    const step = () => {
      setDrifts((prev) =>
        prev.map((d) => {
          let { dx, dy, vx, vy } = d;
          dx += vx; dy += vy;
          if (Math.abs(dx) > 12) vx *= -1;
          if (Math.abs(dy) > 12) vy *= -1;
          return { dx, dy, vx, vy };
        })
      );
      animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const cx = vw / 2;
  const cy = vh / 2;

  // Scale radius and node size based on screen width
  const isMobile = vw < 600;
  const isSmall = vw < 400;
  const radiusScale = isSmall ? 0.52 : isMobile ? 0.62 : 1;
  const sizeScale = isSmall ? 0.72 : isMobile ? 0.82 : 1;

  const nodePositions = NODES.map((node, i) => {
    const rad = (node.angle * Math.PI) / 180;
    return {
      ...node,
      x: cx + Math.cos(rad) * node.radius * radiusScale + drifts[i].dx,
      y: cy + Math.sin(rad) * node.radius * radiusScale + drifts[i].dy,
      size: Math.round(node.size * sizeScale),
    };
  });

  const center = nodePositions[0];
  const orbitR = [210, 220, 230].map(r => Math.round(r * radiusScale));

  return (
    <div style={{ width: "100vw", height: "100vh", background: NAVY.bg, position: "relative", overflow: "hidden" }}>
      <Stars />

      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1,
        background: `radial-gradient(ellipse at center, transparent 40%, ${NAVY.bgDeep} 100%)`,
      }} />

      <div style={{ position: "fixed", top: 20, left: 16, zIndex: 10, fontFamily: FM, fontSize: "0.6rem", color: NAVY.textMuted, letterSpacing: "0.14em" }}>
        GAUTHAM_C // PORTFOLIO
      </div>
      <div style={{ position: "fixed", top: 20, right: 16, zIndex: 10, fontFamily: FM, fontSize: "0.6rem", color: NAVY.textMuted, letterSpacing: "0.1em" }}>
        EXPLORE THE MAP
      </div>
      <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", zIndex: 10, fontFamily: FM, fontSize: "0.55rem", color: NAVY.textMuted, letterSpacing: "0.12em", whiteSpace: "nowrap" }}>
        CLICK A NODE TO ENTER
      </div>

      <svg ref={svgRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 2 }}>
        {nodePositions.slice(1).map((node) => (
          <g key={node.id}>
            <line x1={center.x} y1={center.y} x2={node.x} y2={node.y}
              stroke={NAVY.accentDim} strokeWidth="0.8" opacity="0.3" />
            <line x1={center.x} y1={center.y} x2={node.x} y2={node.y}
              stroke={NAVY.accent} strokeWidth="1.2" strokeDasharray="5 9" opacity="0.6"
              style={{ animation: "marchDash 1.8s linear infinite" }} />
          </g>
        ))}

        {orbitR.map((r, i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none"
            stroke={NAVY.border} strokeWidth="0.4" opacity={0.4 - i * 0.1} strokeDasharray="1 8" />
        ))}

        {nodePositions.map((node) => (
          <NodeCircle key={node.id} node={node} cx={node.x} cy={node.y}
            active={active} onClick={setActive} />
        ))}
      </svg>

      {active && (
        <ContentPanel
          id={active}
          onClose={() => setActive(null)}
          onNavigate={(target) => {
            setActive(null);                          // ← first set to null
            setTimeout(() => setActive(target), 50); // ← then set target after tiny delay
          }}
        />
      )}

    </div>
  );
}
