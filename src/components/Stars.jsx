import { useRef } from "react";
import { NAVY } from "../theme";

export default function Stars() {
  const stars = useRef(
    Array.from({ length: 120 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: Math.random() * 1.2 + 0.3,
      o: Math.random() * 0.5 + 0.15,
    }))
  );

  return (
    <svg
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {stars.current.map((s, i) => (
        <circle
          key={i}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.r}
          fill={NAVY.star}
          opacity={s.o}
        />
      ))}
    </svg>
  );
}
