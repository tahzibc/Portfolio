// ============================================================
// App.jsx — Main entry point with client-side routing
// Uses hash-based routing so it works on Vercel with no config
// Pages: Home (#/), Work (#/work), Case Studies (#/cases), Resume (#/resume)
// ============================================================

import { useState, useEffect } from "react";
import HomePage from "./HomePage";
import WorkPage  from "./WorkPage";
import CaseStudiesPage from "./CaseStudiesPage";
import ResumePage from "./ResumePage";

// Shared global styles (fonts, body bg, card classes)
const SharedStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Space+Mono:wght@400;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --neon:#9CFF3B;--neon-dim:#5a9422;--neon-glow:rgba(156,255,59,0.28);
      --bg:#070b0f;--bg2:#0c1118;
      --card:rgba(11,16,23,0.93);--border:rgba(156,255,59,0.18);--border-d:rgba(255,255,255,0.06);
      --text:#dce8f0;--muted:#6b7a8d;
      --purple:#b46ef5;--cyan:#00e5ff;--yellow:#ffd700;--pink:#ff6b9d;
    }
    html{scroll-behavior:smooth}
    body{
      background:var(--bg);color:var(--text);
      font-family:'Space Mono',monospace;overflow-x:hidden;
      background-image:
        linear-gradient(rgba(156,255,59,0.022) 1px,transparent 1px),
        linear-gradient(90deg,rgba(156,255,59,0.022) 1px,transparent 1px),
        radial-gradient(ellipse 80% 55% at 50% 0%,rgba(156,255,59,0.045) 0%,transparent 60%);
      background-size:48px 48px,48px 48px,100% 100%;
      background-color:var(--bg);
    }
    body::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:8000;
      background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.022) 3px,rgba(0,0,0,0.022) 4px)}
    .px{font-family:'Press Start 2P',monospace}
    .neon{color:var(--neon);text-shadow:0 0 8px var(--neon),0 0 24px var(--neon-glow)}
    ::-webkit-scrollbar{width:4px}
    ::-webkit-scrollbar-track{background:var(--bg2)}
    ::-webkit-scrollbar-thumb{background:var(--neon-dim);border-radius:2px}
    .card{background:var(--card);border:1px solid var(--border-d);border-radius:8px;backdrop-filter:blur(10px)}
    .card-neon{background:var(--card);border:1px solid var(--border);border-radius:8px;box-shadow:0 0 24px rgba(156,255,59,0.04)}
    .hover-lift{transition:transform 0.2s,border-color 0.2s,box-shadow 0.2s}
    .hover-lift:hover{transform:translateY(-4px);box-shadow:0 12px 36px rgba(0,0,0,0.35)}
    .btn{font-family:'Press Start 2P',monospace;cursor:pointer;border:none;transition:all 0.15s;letter-spacing:1px}
    .btn-neon{background:var(--neon);color:#000;font-size:11px;box-shadow:0 0 18px var(--neon-glow),0 4px 0 #3a6600}
    .btn-neon:hover{background:#b8ff5a;transform:translateY(-2px)}
    .btn-outline{background:transparent;color:var(--neon);font-size:9px;border:1px solid var(--neon);font-family:'Press Start 2P',monospace}
    .btn-outline:hover{background:rgba(156,255,59,0.1)}
    .btn-ghost{background:transparent;color:var(--muted);border:1px solid rgba(255,255,255,0.12);font-family:'Space Mono',monospace;font-size:12px;cursor:pointer;transition:all 0.15s}
    .btn-ghost:hover{color:var(--text);border-color:rgba(255,255,255,0.28)}
    @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
    .fade-up{animation:fadeUp 0.5s ease both}

    @media (max-width: 760px) {
      .site-nav {
        height: auto !important;
        min-height: 52px;
        padding: 10px 12px !important;
        gap: 8px;
        flex-wrap: wrap;
      }

      .site-links {
        order: 3;
        width: 100%;
        flex-wrap: nowrap !important;
        justify-content: flex-start;
        overflow-x: auto;
        padding-bottom: 4px;
        scrollbar-width: none;
      }

      .site-links::-webkit-scrollbar {
        display: none;
      }

      .site-links button {
        flex-shrink: 0;
        font-size: 7px !important;
        padding: 7px 9px !important;
      }

      .site-controls {
        margin-left: auto;
      }

      .site-sound {
        display: none !important;
      }

      .recruiter-toggle {
        font-size: 8px !important;
        padding: 6px 8px !important;
      }
    }

    @media (max-width: 420px) {
      .site-nav .neon {
        font-size: 10px !important;
      }

      .recruiter-toggle {
        font-size: 7px !important;
        padding: 6px !important;
      }
    }
  `}</style>
);

// ============================================================
// MULTI-PAGE NAVBAR (replaces the one inside HomePage)
// ============================================================
const NAV_LINKS = [
  { label: "THE CHALLENGE", path: "/" },
  { label: "CREATIVE WORK", path: "/work" },
  { label: "CASE STUDIES",  path: "/cases" },
  { label: "RESUME",        path: "/resume" },
];

const MultiNavbar = ({ page, setPage, recruiter, onToggleRecruiter }) => (
  <nav className="site-nav" style={{
    position: "sticky", top: 0, zIndex: 600,
    background: "rgba(7,11,15,0.96)",
    borderBottom: "1px solid rgba(156,255,59,0.13)",
    padding: "0 20px", height: "52px",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    backdropFilter: "blur(14px)",
  }}>
    {/* Logo */}
    <button
      onClick={() => { setPage("/"); window.scrollTo(0,0); }}
      style={{ background: "none", border: "none", cursor: "pointer" }}
    >
      <span className="px neon" style={{ fontSize: "12px", letterSpacing: "1px" }}>&gt;_ TAHZIB_C</span>
    </button>

    {/* Page links — hidden on very small screens, shown md+ */}
    <div
      className="site-links"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "4px",
        flexWrap: "wrap",
      }}
    >
      {NAV_LINKS.map(link => (
        <button
          key={link.path}
          onClick={() => { setPage(link.path); window.scrollTo(0,0); }}
          style={{
            background: page === link.path ? "rgba(156,255,59,0.1)" : "transparent",
            border: `1px solid ${page === link.path ? "rgba(156,255,59,0.4)" : "transparent"}`,
            color: page === link.path ? "#9CFF3B" : "#6b7a8d",
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "8px", padding: "6px 12px", borderRadius: "4px",
            cursor: "pointer", transition: "all 0.18s", letterSpacing: "0.5px",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={e => { if (page !== link.path) { e.currentTarget.style.color = "#dce8f0"; }}}
          onMouseLeave={e => { if (page !== link.path) { e.currentTarget.style.color = "#6b7a8d"; }}}
        >
          {link.label}
        </button>
      ))}
    </div>

    {/* Right controls */}
    <div
      className="site-controls"
      style={{ display: "flex", alignItems: "center", gap: "10px" }}
    >
      {/* Only show recruiter toggle on home page */}
      {page === "/" && (
        <button
          onClick={() => {
            onToggleRecruiter();
            window.scrollTo({ top: 0, behavior: "smooth" }); // ← scroll fix
          }}
          style={{
            background: recruiter ? "rgba(180,110,245,0.2)" : "rgba(180,110,245,0.1)",
            color: "#b46ef5",
            border: `1px solid ${recruiter ? "#b46ef5" : "rgba(180,110,245,0.3)"}`,
            fontFamily: "'Space Mono', monospace", fontSize: "10px",
            padding: "7px 12px", borderRadius: "4px", cursor: "pointer", transition: "all 0.15s",
            whiteSpace: "nowrap",
          }}
          className="recruiter-toggle"
        >
          {recruiter ? "◉" : "○"} RECRUITER MODE
        </button>
      )}
      <div className="site-sound" style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11px", color: "#5a6a7a" }}>
        <span>🔊</span><span style={{ color: "#9CFF3B" }}>ON</span>
      </div>
    </div>
  </nav>
);

// ============================================================
// ROOT APP
// ============================================================
export default function App() {
  const [page,      setPage]      = useState("/");
  const [recruiter, setRecruiter] = useState(false);

  // Sync with browser back/forward if needed
useEffect(() => {
  const syncPageWithHash = () => {
    const hash = window.location.hash.replace("#", "") || "/";
    setPage(hash);
  };

  syncPageWithHash();

  window.addEventListener("hashchange", syncPageWithHash);

  return () => {
    window.removeEventListener("hashchange", syncPageWithHash);
  };
}, []);

  const navigate = (path) => {
    setPage(path);
    window.location.hash = path;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (page) {
      case "/work":   return <WorkPage />;
      case "/cases":  return <CaseStudiesPage />;
      case "/resume": return <ResumePage />;
      default:        return <HomePage recruiterMode={recruiter} setRecruiterMode={setRecruiter} />;
    }
  };

  return (
    <>
      <SharedStyles />
      <MultiNavbar
        page={page}
        setPage={navigate}
        recruiter={recruiter}
        onToggleRecruiter={() => setRecruiter(v => !v)}
      />
      <div style={{ animation: "fadeUp 0.35s ease both" }}>
        {renderPage()}
      </div>
    </>
  );
}
