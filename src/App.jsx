import { useState } from "react";
import { NAVY } from "./theme";
import Intro from "./components/Intro";
import OrbitalMap from "./components/OrbitalMap";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [mapVisible, setMapVisible] = useState(false);

  const handleEnter = () => {
    setEntered(true);
    setTimeout(() => setMapVisible(true), 100);
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow: hidden; background: ${NAVY.bg}; }
        @keyframes scanSlide { from { left: -60%; } to { left: 150%; } }
        @keyframes spin    { from { transform: rotate(0deg);    } to { transform: rotate(360deg);  } }
        @keyframes spinR   { from { transform: rotate(0deg);    } to { transform: rotate(-360deg); } }
        @keyframes marchDash     { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -28; } }
        @keyframes fadeSlideIn   { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes chevronFade   { 0%, 100% { opacity: 0; transform: translateY(-4px) rotate(45deg); } 50% { opacity: 0.8; transform: translateY(0) rotate(45deg); } }
        ::-webkit-scrollbar       { width: 4px; }
        ::-webkit-scrollbar-track { background: ${NAVY.bg}; }
        ::-webkit-scrollbar-thumb { background: ${NAVY.border}; }
      `}</style>

      <link
        href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Share+Tech+Mono&display=swap"
        rel="stylesheet"
      />

      {!entered && <Intro onEnter={handleEnter} />}
      {mapVisible && <OrbitalMap />}
    </>
  );
}
