import { NAVY, FM } from "../theme";

export default function Tag({ children }) {
  return (
    <span
      style={{
        fontFamily: FM,
        fontSize: "0.6rem",
        letterSpacing: "0.08em",
        color: NAVY.accent,
        border: `0.5px solid ${NAVY.borderAccent}`,
        padding: "2px 8px",
        background: NAVY.accentFaint,
        display: "inline-block",
      }}
    >
      {children}
    </span>
  );
}
