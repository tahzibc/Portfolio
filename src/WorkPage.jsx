// ============================================================
// WorkPage.jsx — Creative Work & Campaign Deliverables
// ✏️  To add images: put them in /public/work/ in your project
//     then update the src paths below
// ============================================================

import { useState } from "react";

// ✏️  ADD YOUR POSTERS HERE — update src with real image paths
// Place images in your project's /public/work/ folder
const WORK_ITEMS = [
  {
    id: 1,
    client: "Rainbow Chinese Restaurant",
    title: "Fantastic Fridays — October Giveaway",
    type: "Social Media Campaign",
    tag: "Promotional Post",
    color: "#ffd700",
    description: "Designed a promotional giveaway campaign poster for Rainbow Chinese Restaurant to drive Friday foot traffic and social engagement. The campaign offered a free weekly meal to the winner and a 10% friend discount to increase word-of-mouth referrals.",
    deliverable: "Instagram / Facebook Post",
    src: "/work/rainbow-fridays.jpeg",   // ✏️ update filename
    aspectRatio: "1/1",
  },
  {
    id: 2,
    client: "OSTEO Pain Health Care",
    title: "Benefits of Therapeutic Massage",
    type: "Healthcare Marketing",
    tag: "Educational Poster",
    color: "#9CFF3B",
    description: "Created an educational Instagram Story poster for OSTEO Pain Health Care to promote their Registered Massage Therapy (RMT) services. Designed to inform potential patients about treatment benefits while maintaining a professional, trustworthy clinical aesthetic.",
    deliverable: "Instagram Story",
    src: "/work/osteo-massage.png",      // ✏️ update filename
    aspectRatio: "9/16",
  },
  {
    id: 3,
    client: "Seneca Photography Club",
    title: "Photography Exhibition — Moments in Focus",
    type: "Event Marketing",
    tag: "Event Poster",
    color: "#ff6b9d",
    description: "Designed the official event poster for the Seneca Photography Club's 'Moments in Focus' Photography Exhibition. The poster communicated date, venue, and prizes while using a dark cinematic aesthetic to reflect the creative nature of the event.",
    deliverable: "Print & Digital Poster",
    src: "/work/photo-exhibition.jpeg",  // ✏️ update filename
    aspectRatio: "3/4",
  },
  {
    id: 4,
    client: "Seneca Photography Club",
    title: "Photography Contest — Moments in Focus",
    type: "Event Marketing",
    tag: "Contest Poster",
    color: "#b46ef5",
    description: "Designed the Photography Contest call-to-action poster to drive contest submissions for the club's annual showcase. Incorporated a film-strip layout, QR code for entry, prize breakdown, and deadline — balancing visual creativity with clear information hierarchy.",
    deliverable: "Digital Campaign Asset",
    src: "/work/photo-contest.jpeg",     // ✏️ update filename
    aspectRatio: "3/4",
  },
];

const FILTERS = ["All", "Social Media Campaign", "Healthcare Marketing", "Event Marketing"];

export default function WorkPage() {
  const [active,   setActive]   = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered = active === "All"
    ? WORK_ITEMS
    : WORK_ITEMS.filter(w => w.type === active);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingBottom: "80px" }}>

      {/* Page header */}
      <div style={{
        padding: "60px 32px 40px",
        maxWidth: "1100px",
        margin: "0 auto",
        textAlign: "center",
      }}>
        <div className="px" style={{ fontSize: "8px", color: "rgba(156,255,59,0.6)", letterSpacing: "3px", marginBottom: "16px" }}>
          // CREATIVE EXECUTIONS
        </div>
        <h1 className="px" style={{ fontSize: "clamp(18px,4vw,32px)", color: "#fff", lineHeight: 1.3, marginBottom: "14px" }}>
          Campaign Deliverables<br />
          <span className="neon">&amp; Design Work</span>
        </h1>
        <p style={{
  fontSize: "14px",
  color: "#6b7a8d",
  maxWidth: "620px",
  lineHeight: 1.9,
  margin: "0 auto",
}}>
  Real marketing assets produced for real clients — from promotional campaigns to event collateral. Every piece was built to serve a specific audience and business objective.
</p>
      </div>

      {/* Filter bar */}
      <div style={{ padding: "0 32px 36px", maxWidth: "1100px", margin: "0 auto" }}>
        <div
  style={{
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    justifyContent: "center",
  }}
>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActive(f)}
              style={{
                padding: "8px 18px",
                borderRadius: "4px",
                border: `1px solid ${active === f ? "#9CFF3B" : "rgba(255,255,255,0.1)"}`,
                background: active === f ? "rgba(156,255,59,0.1)" : "transparent",
                color: active === f ? "#9CFF3B" : "#6b7a8d",
                fontFamily: "'Space Mono', monospace",
                fontSize: "11px",
                cursor: "pointer",
                transition: "all 0.18s",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Work grid */}
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 32px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "24px",
      }}>
        {filtered.map(item => (
          <div
            key={item.id}
            className="card hover-lift"
            style={{
              border: `1px solid ${item.color}1a`,
              overflow: "hidden",
              cursor: "pointer",
              transition: "all 0.22s",
            }}
            onClick={() => setLightbox(item)}
            onMouseEnter={e => { e.currentTarget.style.borderColor = `${item.color}55`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = `${item.color}1a`; }}
          >
            {/* Image */}
            <div style={{
              width: "100%",
              aspectRatio: "4/3",
              background: "#0c1118",
              overflow: "hidden",
              position: "relative",
            }}>
              <img
                src={item.src}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
              />
              {/* Tag overlay */}
              <div style={{
                position: "absolute",
                top: "12px",
                left: "12px",
                padding: "4px 10px",
                background: `${item.color}dd`,
                borderRadius: "3px",
                fontSize: "9px",
                fontFamily: "'Press Start 2P', monospace",
                color: "#000",
                letterSpacing: "0.5px",
              }}>
                {item.tag}
              </div>
              {/* Expand hint */}
              <div style={{
                position: "absolute",
                bottom: "12px",
                right: "12px",
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "rgba(0,0,0,0.7)",
                border: "1px solid rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
              }}>
                🔍
              </div>
            </div>

            {/* Info */}
            <div style={{ padding: "18px" }}>
              <div style={{ fontSize: "10px", color: item.color, marginBottom: "6px", fontFamily: "'Space Mono', monospace" }}>
                {item.client}
              </div>
              <div style={{ fontSize: "14px", fontWeight: "700", color: "#dce8f0", marginBottom: "8px", lineHeight: 1.4 }}>
                {item.title}
              </div>
              <div style={{ fontSize: "11px", color: "#5a6a7a", lineHeight: 1.75, marginBottom: "12px" }}>
                {item.description.substring(0, 100)}…
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "10px", color: "#3a4858" }}>📦</span>
                <span style={{ fontSize: "10px", color: "#5a6a7a" }}>{item.deliverable}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Coming soon note */}
      <div style={{
        maxWidth: "1100px",
        margin: "40px auto 0",
        padding: "0 32px",
      }}>
        <div className="card" style={{
          padding: "24px",
          border: "1px solid rgba(156,255,59,0.1)",
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}>
          <span style={{ fontSize: "24px" }}>🚧</span>
          <div>
            <div className="px" style={{ fontSize: "8px", color: "#5a6a7a", marginBottom: "6px" }}>MORE WORK COMING SOON</div>
            <div style={{ fontSize: "12px", color: "#5a6a7a", lineHeight: 1.8 }}>
              Additional campaign work from Bruvanz Café and Zaitoun Kabob will be added here shortly.
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.92)",
            zIndex: 9000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: "var(--card)",
              border: `1px solid ${lightbox.color}44`,
              borderRadius: "12px",
              maxWidth: "900px",
              width: "100%",
              maxHeight: "90vh",
              overflow: "auto",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            {/* Image side */}
            <div style={{
              flex: "1 1 320px",
              background: "#080c10",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px",
              minHeight: "300px",
            }}>
              <img
                src={lightbox.src}
                alt={lightbox.title}
                style={{
                  maxWidth: "100%",
                  maxHeight: "70vh",
                  objectFit: "contain",
                  borderRadius: "4px",
                }}
              />
            </div>

            {/* Info side */}
            <div style={{ flex: "1 1 280px", padding: "32px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                <span style={{ fontSize: "9px", padding: "4px 10px", border: `1px solid ${lightbox.color}`, borderRadius: "3px", color: lightbox.color, fontFamily: "'Press Start 2P', monospace" }}>
                  {lightbox.tag}
                </span>
                <button
                  onClick={() => setLightbox(null)}
                  style={{ background: "none", border: "none", color: "#5a6a7a", fontSize: "20px", cursor: "pointer", lineHeight: 1 }}
                >
                  ✕
                </button>
              </div>
              <div style={{ fontSize: "11px", color: lightbox.color, marginBottom: "8px", fontFamily: "'Space Mono', monospace" }}>
                {lightbox.client}
              </div>
              <h2 style={{ fontSize: "18px", color: "#dce8f0", fontWeight: "700", marginBottom: "16px", lineHeight: 1.4 }}>
                {lightbox.title}
              </h2>
              <p style={{ fontSize: "13px", color: "#7a8a9a", lineHeight: 1.9, marginBottom: "20px" }}>
                {lightbox.description}
              </p>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "16px" }}>
                {[
                  ["Type", lightbox.type],
                  ["Deliverable", lightbox.deliverable],
                  ["Client", lightbox.client],
                ].map(([l, v]) => (
                  <div key={l} style={{ display: "flex", gap: "12px", marginBottom: "8px", alignItems: "baseline" }}>
                    <span className="px" style={{ fontSize: "7px", color: "#5a6a7a", width: "80px", flexShrink: 0 }}>{l}</span>
                    <span style={{ fontSize: "12px", color: "#8899aa" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
