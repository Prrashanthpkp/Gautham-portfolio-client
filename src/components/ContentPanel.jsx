import { useState, useEffect } from "react";
import { NAVY, FM, FD } from "../theme";
import { CONTENT } from "../data/content";
import Tag from "./Tag";
import SectionLoader from "./SectionLoader";
import AnimatedSkillBar from "./AnimatedSkillBar";

// ✅ Define useVw ONCE at the top so all sections can use it
function useVw() {
  const [vw, setVw] = useState(window.innerWidth);
  useEffect(() => {
    const fn = () => setVw(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return vw;
}

function StatCard({ label, value, clickable, isMobile, onNavigate }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => clickable && onNavigate("projects")}
      onMouseEnter={() => clickable && setHovered(true)}
      onMouseLeave={() => clickable && setHovered(false)}
      style={{
        background: hovered ? NAVY.surfaceHigh : NAVY.surface,
        padding: isMobile ? "0.75rem" : "1rem",
        cursor: clickable ? "pointer" : "default",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.25s ease",
        borderTop: hovered ? `1.5px solid ${NAVY.accent}` : "1.5px solid transparent",
      }}
    >
      {/* animated scan line on hover */}
      {hovered && (
        <div style={{
          position: "absolute", top: 0, left: "-100%",
          width: "60%", height: "100%",
          background: `linear-gradient(90deg, transparent, ${NAVY.accentFaint}, transparent)`,
          animation: "scanSlide 0.6s ease forwards",
          pointerEvents: "none",
        }} />
      )}

      <div style={{
        fontFamily: FM, fontSize: "0.5rem",
        color: hovered ? NAVY.accent : NAVY.textMuted,
        letterSpacing: "0.14em", marginBottom: "6px",
        transition: "color 0.2s",
      }}>
        {label}
        {clickable && (
          <span style={{
            marginLeft: "6px",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.2s",
            fontSize: "0.5rem",
          }}>→</span>
        )}
      </div>

      <div style={{
        fontFamily: FD,
        fontSize: isMobile ? "0.9rem" : "1.1rem",
        fontWeight: 700,
        color: value === "ACTIVE" ? NAVY.accent : hovered ? NAVY.accent : NAVY.text,
        letterSpacing: "0.06em",
        transition: "color 0.2s, transform 0.2s",
        transform: hovered ? "translateX(4px)" : "translateX(0)",
      }}>
        {value}
      </div>
    </div>
  );
}

function SectionAbout({ data, onNavigate }) {
  const vw = useVw();
  const isMobile = vw < 600;
  return (
    <div style={{ animation: "fadeSlideIn 0.4s ease forwards" }}>
      {data.body.map((p, i) => (
        <p key={i} style={{ fontFamily: FM, fontSize: isMobile ? "0.78rem" : "0.73rem", color: NAVY.textSub, lineHeight: 2.1, marginBottom: "1.2rem", animation: `fadeSlideIn 0.35s ease ${i * 0.1}s both` }}>
          {p}
        </p>
      ))}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "2rem" }}>
        {data.tags.map((t, i) => (
          <span key={t} style={{ animation: `fadeSlideIn 0.3s ease ${0.3 + i * 0.07}s both` }}>
            <Tag>{t}</Tag>
          </span>
        ))}
      </div>
      <div style={{
        marginTop: "3rem",
        display: "grid",
        gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)",
        gap: "1px", background: NAVY.border,
        animation: "fadeSlideIn 0.4s ease 0.5s both",
      }}>
        {[["PROJECTS", "02", true], ["PROTOTYPES", "05", true], ["ENGINE", "UNITY", false], ["STATUS", "ACTIVE", false]].map(([l, v, clickable]) => (
          <StatCard
            key={l}
            label={l}
            value={v}
            clickable={clickable}
            isMobile={isMobile}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}

function DownloadButton({ url, label = "DOWNLOAD" }) {
  const [hovered, setHovered] = useState(false);
  if (!url) return null;
  return (

    <a href={url}
      target="_blank"
      rel="noreferrer"
      onClick={e => e.stopPropagation()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
        fontFamily: FM,
        fontSize: "0.6rem",
        letterSpacing: "0.12em",
        color: hovered ? NAVY.text : NAVY.accent,
        border: `0.5px solid ${hovered ? NAVY.accent : NAVY.borderAccent}`,
        background: hovered ? NAVY.accent + "22" : NAVY.accentFaint,
        padding: "4px 10px",
        textDecoration: "none",
        transition: "all 0.2s ease",
        transform: hovered ? "translateY(-1px)" : "translateY(0)",
        marginTop: "10px",
      }}>
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"
        style={{ transition: "transform 0.2s", transform: hovered ? "translateY(1px)" : "translateY(0)" }}>
        <path d="M5 1v5M2.5 4L5 6.5 7.5 4M1.5 8.5h7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </a>
  );
}

function SectionProjects({ data, onOpenModal }) {
  const vw = useVw();

  return (
    <div>
      <div style={{
        display: "grid",
        gridTemplateColumns: vw < 1024 ? "1fr" : "1fr 1fr",
        gap: "1px",
        background: NAVY.border
      }}>
        {data.items.map((p, i) => (
          <div
            key={p.id}
            onClick={() => onOpenModal(i)}
            style={{
              background: p.featured ? NAVY.surfaceHigh : NAVY.surface,
              padding: "1.5rem",
              borderTop: p.featured ? `1.5px solid ${NAVY.accent}` : "none",
              animation: `fadeSlideIn 0.35s ease ${i * 0.08}s both`,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
          >
            <div style={{ width: "100%", height: "130px", marginBottom: "14px", overflow: "hidden", background: NAVY.border, position: "relative" }}>
              {p.video && (!p.images || p.images.length === 0) ? (
                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "6px" }}>
                  <div style={{ fontFamily: FM, fontSize: "1.4rem", color: NAVY.accent }}>▶</div>
                  <div style={{ fontFamily: FM, fontSize: "0.65rem", color: NAVY.textMuted, letterSpacing: "0.1em" }}>VIDEO</div>
                </div>
              ) : p.images && p.images.length > 0 ? (
                <>
                  <img src={p.images[0]} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }} onError={e => { e.currentTarget.style.display = "none"; }} />
                  {p.images.length > 1 && (
                    <div style={{ position: "absolute", bottom: "6px", right: "8px", fontFamily: FM, fontSize: "0.6rem", color: NAVY.text, background: "rgba(4,11,20,0.75)", padding: "2px 7px" }}>
                      +{p.images.length - 1}
                    </div>
                  )}
                </>
              ) : (
                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontFamily: FM, fontSize: "0.65rem", color: NAVY.textMuted }}>NO PREVIEW</span>
                </div>
              )}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ fontFamily: FM, fontSize: "0.68rem", color: NAVY.textMuted }}>{p.id}</span>
              <span style={{ fontFamily: FM, fontSize: "0.68rem", color: p.featured ? NAVY.accent : NAVY.textMuted, border: `0.5px solid ${p.featured ? NAVY.borderAccent : NAVY.border}`, padding: "1px 8px" }}>{p.type}</span>
            </div>
            <div style={{ fontFamily: FD, fontSize: "1.15rem", fontWeight: 700, color: NAVY.text, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: "4px" }}>{p.name}</div>
            <div style={{ fontFamily: FM, fontSize: "0.7rem", color: NAVY.textMuted, marginBottom: "10px" }}>{p.period}</div>
            {p.role && <div style={{ fontFamily: FM, fontSize: "0.68rem", color: NAVY.accent, marginBottom: "10px" }}>ROLE: {p.role}</div>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
              {p.tags.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>

            {/* VIEW DETAILS + DOWNLOAD row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "12px" }}>
              <div style={{ fontFamily: FM, fontSize: "0.65rem", color: NAVY.accentDim, letterSpacing: "0.1em" }}>
                [ VIEW DETAILS → ]
              </div>
              <DownloadButton url={p.driveUrl} />
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

function SectionSkills({ data }) {
  const vw = useVw();
  return (
    <div style={{ display: "grid", gridTemplateColumns: vw < 1024 ? "1fr" : "1fr 1fr", gap: "0 4rem" }}>
      {data.bars.map((sk, i) => (
        <AnimatedSkillBar key={sk.name} sk={sk} index={i} />
      ))}
    </div>
  );
}

function SectionResume({ data }) {
  const vw = useVw();
  const isMobile = vw < 600;
  return (
    <div>
      {data.resumeUrl && (
        <div style={{ marginBottom: "2rem" }}>
          <DownloadButton url={data.resumeUrl} label="DOWNLOAD RESUME" />
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: vw < 1024 ? "1fr" : "1fr 1fr", gap: "2rem" }}>
        <div>
          <div style={{ fontFamily: FM, fontSize: "0.55rem", color: NAVY.accent, letterSpacing: "0.18em", marginBottom: "1rem", borderBottom: `0.5px solid ${NAVY.border}`, paddingBottom: "8px" }}>
            EDUCATION_LOG
          </div>
          {data.education.map((e, i) => (
            <div key={i} style={{ marginBottom: "1rem", paddingLeft: "0.75rem", borderLeft: `1.5px solid ${i === 0 ? NAVY.accent : NAVY.border}`, animation: `fadeSlideIn 0.35s ease ${i * 0.12}s both` }}>
              <div style={{ fontFamily: FD, fontSize: "0.9rem", fontWeight: 600, color: NAVY.text }}>{e.title}</div>
              <div style={{ fontFamily: FM, fontSize: "0.6rem", color: NAVY.textSub, marginTop: "2px" }}>{e.place}</div>
              {e.date && <div style={{ fontFamily: FM, fontSize: "0.55rem", color: NAVY.accent, marginTop: "2px" }}>{e.date}</div>}
            </div>
          ))}
          <div style={{ fontFamily: FM, fontSize: "0.55rem", color: NAVY.accent, letterSpacing: "0.18em", marginBottom: "1rem", marginTop: "1.5rem", borderBottom: `0.5px solid ${NAVY.border}`, paddingBottom: "8px" }}>
            LANGUAGE_PACK
          </div>
          {data.languages.map(([lang, lvl], i) => (
            <div key={lang} style={{ marginBottom: "10px", animation: `fadeSlideIn 0.35s ease ${0.4 + i * 0.1}s both` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <span style={{ fontFamily: FM, fontSize: "0.6rem", color: NAVY.textSub }}>{lang}</span>
                <span style={{ fontFamily: FM, fontSize: "0.55rem", color: NAVY.textMuted }}>{lvl === 55 ? "RECEPTIVE" : "FLUENT"}</span>
              </div>
              <div style={{ height: "3px", background: NAVY.border }}>
                <div style={{ height: "100%", width: `${lvl}%`, background: NAVY.accent, opacity: 0.65 }} />
              </div>
            </div>
          ))}
        </div>
        <div>
          <div style={{ fontFamily: FM, fontSize: "0.55rem", color: NAVY.accent, letterSpacing: "0.18em", marginBottom: "1rem", borderBottom: `0.5px solid ${NAVY.border}`, paddingBottom: "8px" }}>
            PASSIVE_ABILITIES
          </div>
          {data.softSkills.map((sk, i) => (
            <div key={sk} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", animation: `fadeSlideIn 0.3s ease ${i * 0.1}s both` }}>
              <div style={{ width: 4, height: 4, background: NAVY.accent, flexShrink: 0 }} />
              <span style={{ fontFamily: FM, fontSize: "0.65rem", color: NAVY.textSub }}>{sk}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionContact({ data }) {
  return (
    <div style={{ maxWidth: "100%" }}>
      <p style={{ fontFamily: FM, fontSize: "0.72rem", color: NAVY.textSub, lineHeight: 2.3, marginBottom: "3rem", animation: "fadeSlideIn 0.4s ease 0.05s both" }}>
        {">"} Open to collaborations, game jam teams,<br />
        {">"} freelance projects and creative conversations.<br />
        {">"} Let's build something worth playing.
      </p>
      {data.links.map((item, i) => (
        <div key={item.label} style={{ marginBottom: "1.4rem", paddingBottom: "1.4rem", borderBottom: `0.5px solid ${NAVY.border}`, animation: `fadeSlideIn 0.35s ease ${0.1 + i * 0.1}s both` }}>
          <div style={{ fontFamily: FM, fontSize: "0.52rem", color: NAVY.textMuted, letterSpacing: "0.16em", marginBottom: "5px" }}>
            {item.label}
          </div>
          {item.href ? (
            <a href={item.href} target="_blank" rel="noreferrer" style={{ fontFamily: FM, fontSize: "0.72rem", color: NAVY.accent, textDecoration: "none" }}>
              {item.val}
            </a>
          ) : (
            <span style={{ fontFamily: FM, fontSize: "0.72rem", color: NAVY.text }}>{item.val}</span>
          )}
        </div>
      ))}
    </div>
  );
}

const SECTION_MAP = {
  about: SectionAbout,
  projects: SectionProjects,
  skills: SectionSkills,
  resume: SectionResume,
  contact: SectionContact,
};

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  const longMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  const embedMatch = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
  const id = (shortMatch && shortMatch[1]) || (longMatch && longMatch[1]) || (embedMatch && embedMatch[1]);
  return id ? `https://www.youtube.com/embed/${id}` : null;
}

function ProjectModal({ item, imgIndex, setImgIndex, onClose, vw }) {
  const prevImg = (e) => { e.stopPropagation(); setImgIndex((p) => (p - 1 + item.images.length) % item.images.length); };
  const nextImg = (e) => { e.stopPropagation(); setImgIndex((p) => (p + 1) % item.images.length); };

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(4,11,20,0.94)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: vw < 600 ? "1rem" : "2rem",
        animation: "fadeSlideIn 0.25s ease forwards",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: NAVY.surface,
          border: `0.5px solid ${NAVY.borderAccent}`,
          maxWidth: "740px", width: "100%", maxHeight: "88vh",
          overflowY: "auto", padding: vw < 600 ? "1.2rem" : "2.5rem",
          borderTop: `2px solid ${NAVY.accent}`,
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* VIDEO */}
        {item.video && (
          getYouTubeEmbedUrl(item.video) ? (
            <div style={{ position: "relative", width: "100%", paddingTop: "56.25%", marginBottom: "1.5rem", background: "#000" }}>
              <iframe
                src={getYouTubeEmbedUrl(item.video)}
                title={item.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
              />
            </div>
          ) : (
            <video
              src={item.video}
              controls
              style={{ width: "100%", marginBottom: "1.5rem", background: "#000", maxHeight: "340px" }}
            />
          )
        )}

        {/* IMAGES */}
        {!item.video && item.images && item.images.length > 0 && (
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ position: "relative", width: "100%", height: vw < 600 ? "200px" : "280px", background: NAVY.border, overflow: "hidden" }}>
              <img
                src={item.images[imgIndex]}
                alt={`${item.name} ${imgIndex + 1}`}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={e => { e.currentTarget.style.display = "none"; }}
              />
              {item.images.length > 1 && (
                <>
                  <button onClick={prevImg} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", background: "rgba(4,11,20,0.75)", border: `0.5px solid ${NAVY.border}`, color: NAVY.text, fontFamily: FM, fontSize: "1rem", cursor: "pointer", padding: "8px 14px" }}>‹</button>
                  <button onClick={nextImg} style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", background: "rgba(4,11,20,0.75)", border: `0.5px solid ${NAVY.border}`, color: NAVY.text, fontFamily: FM, fontSize: "1rem", cursor: "pointer", padding: "8px 14px" }}>›</button>
                  <div style={{ position: "absolute", bottom: "8px", right: "12px", fontFamily: FM, fontSize: "0.65rem", color: NAVY.text, background: "rgba(4,11,20,0.75)", padding: "2px 8px" }}>
                    {imgIndex + 1} / {item.images.length}
                  </div>
                </>
              )}
            </div>

            {/* THUMBNAILS */}
            {item.images.length > 1 && (
              <div style={{ display: "flex", gap: "4px", marginTop: "4px", overflowX: "auto" }}>
                {item.images.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setImgIndex(idx)}
                    style={{
                      width: "56px", height: "40px", flexShrink: 0,
                      border: `1.5px solid ${idx === imgIndex ? NAVY.accent : "transparent"}`,
                      cursor: "pointer", overflow: "hidden",
                      opacity: idx === imgIndex ? 1 : 0.5,
                      transition: "opacity 0.15s, border 0.15s",
                    }}
                  >
                    <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => { e.currentTarget.style.display = "none"; }} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ fontFamily: FM, fontSize: "0.68rem", color: NAVY.textMuted }}>{item.id}</span>
          <span style={{ fontFamily: FM, fontSize: "0.68rem", color: item.featured ? NAVY.accent : NAVY.textMuted, border: `0.5px solid ${item.featured ? NAVY.borderAccent : NAVY.border}`, padding: "1px 8px" }}>{item.type}</span>
        </div>

        {/* TITLE */}
        <div style={{ fontFamily: FD, fontSize: vw < 600 ? "1.3rem" : "1.7rem", fontWeight: 700, color: NAVY.text, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>{item.name}</div>
        <div style={{ fontFamily: FM, fontSize: "0.75rem", color: NAVY.accent, marginBottom: item.role ? "6px" : "1.2rem" }}>{item.period}</div>
        {item.role && (
          <div style={{ fontFamily: FM, fontSize: "0.72rem", color: NAVY.accentDim, marginBottom: "1.2rem", letterSpacing: "0.08em" }}>ROLE: {item.role}</div>
        )}

        {/* DESCRIPTION */}
        <p style={{ fontFamily: FM, fontSize: vw < 600 ? "0.75rem" : "0.82rem", color: NAVY.textSub, lineHeight: 2.1, marginBottom: "1.5rem" }}>
          {item.description}
        </p>

        {/* TAGS */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "2rem" }}>
          {item.tags.map(t => <Tag key={t}>{t}</Tag>)}
        </div>

        {/* DOWNLOAD BUTTON */}
        {item.driveUrl && <div style={{ marginBottom: "1.5rem" }}><DownloadButton url={item.driveUrl} /></div>}

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          style={{ background: "none", border: `0.5px solid ${NAVY.border}`, cursor: "pointer", color: NAVY.textSub, fontFamily: FM, fontSize: "0.72rem", letterSpacing: "0.14em", padding: "10px 22px" }}
        >
          [ CLOSE ]
        </button>
      </div>
    </div>
  );
}

export default function ContentPanel({ id, onClose, onNavigate }) {
  const [phase, setPhase] = useState("entering");
  const [loaded, setLoaded] = useState(false);
  // NEW: modal state lifted here
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [imgIndex, setImgIndex] = useState(0);

  const data = CONTENT[id];
  const vw = useVw();

  useEffect(() => {
    const t = setTimeout(() => setPhase("visible"), 20);
    return () => clearTimeout(t);
  }, []);

  const handleClose = () => {
    setPhase("leaving");
    setTimeout(onClose, 460); // fixed from 430
  };

  const openModal = (i) => { setSelectedIndex(i); setImgIndex(0); };
  const closeModal = () => setSelectedIndex(null);

  const item = selectedIndex !== null && data?.projects
    ? data.items[selectedIndex]
    : selectedIndex !== null && id === "projects"
      ? CONTENT.projects.items[selectedIndex]
      : null;

  // pass correct data
  const projectData = CONTENT["projects"];

  const clipMap = {
    entering: "circle(0% at 50% 50%)",
    visible: "circle(150% at 50% 50%)",
    leaving: "circle(0% at 50% 50%)",
  };

  if (!data) return null;

  const SectionContent = SECTION_MAP[id];
  const isMobile = vw < 600;
  const pad = isMobile ? "1rem" : "2.5rem";

  return (
    <>
      {/* CLIPPED PANEL */}
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 50,
          background: NAVY.bgDeep,
          display: "flex", flexDirection: "column",
          clipPath: clipMap[phase],
          transition: "clip-path 0.45s cubic-bezier(0.77,0,0.18,1)",
        }}
      >
        {/* header */}
        <div style={{
          padding: isMobile ? "1rem" : "1.5rem 2.5rem",
          borderBottom: `0.5px solid ${NAVY.border}`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          opacity: phase === "visible" ? 1 : 0,
          transition: "opacity 0.3s 0.2s",
          gap: "1rem",
        }}>
          <div>
            <div style={{ fontFamily: FM, fontSize: isMobile ? "0.5rem" : "0.55rem", color: NAVY.accent, letterSpacing: "0.2em", marginBottom: "4px" }}>
              // {id.toUpperCase()}
            </div>
            <div style={{ fontFamily: FD, fontSize: isMobile ? "1.2rem" : "clamp(1.4rem,3vw,2.2rem)", fontWeight: 700, color: NAVY.text, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {data.title}
            </div>
          </div>
          <button
            onClick={handleClose}
            style={{
              background: "none", border: `0.5px solid ${NAVY.border}`,
              cursor: "pointer", color: NAVY.textSub,
              fontFamily: FM, fontSize: isMobile ? "0.52rem" : "0.6rem",
              letterSpacing: "0.14em", padding: isMobile ? "6px 10px" : "8px 16px",
              whiteSpace: "nowrap", flexShrink: 0,
            }}
          >
            {isMobile ? "[ BACK ]" : "[ BACK TO MAP ]"}
          </button>
        </div>

        <div
          id="content-scroll-body"
          style={{
            flex: 1, overflowY: "auto", padding: pad,
            opacity: phase === "visible" ? 1 : 0,
            transform: phase === "visible" ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.35s 0.25s, transform 0.35s 0.25s",
          }}
        >
          {!loaded
            ? <SectionLoader id={id} onDone={() => setLoaded(true)} />
            : id === "projects"
              ? <SectionProjects data={data} onOpenModal={openModal} />
              : id === "about"
                ? <SectionAbout data={data} onNavigate={(target) => {
                  setPhase("leaving");
                  setTimeout(() => {
                     onNavigate(target);
                  }, 460);
                }} />
                : <SectionContent data={data} />
          }
        </div>
      </div>

      {/* MODAL — outside clipped div, so position:fixed works correctly */}
      {item && (
        <ProjectModal
          item={item}
          imgIndex={imgIndex}
          setImgIndex={setImgIndex}
          onClose={closeModal}
          vw={vw}
        />
      )}
    </>
  );
}