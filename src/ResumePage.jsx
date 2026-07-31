// ============================================================
// ResumePage.jsx — Embedded Resume Viewer
// ✏️  Replace RESUME_URL with your hosted PDF link
//     Options:
//     1. GitHub Raw:  https://raw.githubusercontent.com/USERNAME/REPO/main/resume.pdf
//     2. Google Drive: File → Share → Get link → change to "Anyone with link"
//        then swap /view for /preview in the URL
// ============================================================

const RESUME_URL = "/Tahzib-Chowdhury-Resume.pdf";

export default function ResumePage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingBottom: "60px" }}>

      {/* Header */}
      <div
  style={{
    padding: "60px 32px 32px",
    maxWidth: "960px",
    margin: "0 auto",
    textAlign: "center",
  }}
>
        <div className="px" style={{ fontSize: "8px", color: "rgba(156,255,59,0.6)", letterSpacing: "3px", marginBottom: "16px" }}>
          // CREDENTIALS
        </div>
        <h1 className="px" style={{ fontSize: "clamp(16px,3.5vw,26px)", color: "#fff", lineHeight: 1.4, marginBottom: "14px" }}>
          Resume —<br /><span className="neon">Tahzib Chowdhury</span>
        </h1>
        <p
  style={{
    fontSize: "13px",
    color: "#6b7a8d",
    lineHeight: 1.9,
    maxWidth: "600px",
    margin: "0 auto 24px",
  }}
>
          Marketing Coordinator · Toronto, ON · GPA 3.6 · Seneca Polytechnic
        </p>

        {/* Action buttons */}
        <div
  style={{
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: "36px",
  }}
>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-neon"
            style={{ padding: "12px 24px", borderRadius: "5px", textDecoration: "none", display: "inline-block", fontSize: "10px" }}
          >
            ⬇ DOWNLOAD PDF
          </a>
          <a
            href="mailto:7ahzib@gmail.com"
            className="btn btn-outline"
            style={{ padding: "12px 24px", borderRadius: "5px", textDecoration: "none", display: "inline-block" }}
          >
            ✉ EMAIL ME
          </a>
          <a
            href="https://linkedin.com/in/tahzibchowdhury"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
            style={{ padding: "12px 24px", borderRadius: "5px", textDecoration: "none", display: "inline-block" }}
          >
            🔗 LINKEDIN
          </a>
        </div>
      </div>

      {/* PDF Embed */}
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 32px" }}>
        {RESUME_URL && RESUME_URL !== "#" ? (
          <div className="card-neon" style={{ borderRadius: "10px", overflow: "hidden", padding: "4px" }}>
            <iframe
              src={`${RESUME_URL}#toolbar=0&navpanes=0&scrollbar=0`}
              width="100%"
              height="900px"
              style={{ border: "none", borderRadius: "8px", display: "block" }}
              title="Tahzib Chowdhury Resume"
            />
          </div>
        ) : (
          /* Placeholder shown until RESUME_URL is filled in */
          <div className="card-neon" style={{ borderRadius: "10px", minHeight: "600px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "20px", padding: "48px 32px", textAlign: "center" }}>
            <span style={{ fontSize: "48px" }}>📄</span>
            <div className="px" style={{ fontSize: "9px", color: "#9CFF3B", letterSpacing: "2px" }}>RESUME EMBED</div>
            <div style={{ fontSize: "13px", color: "#6b7a8d", maxWidth: "420px", lineHeight: 1.9 }}>
              To display the resume here, upload your PDF and add the link to <code style={{ color: "#9CFF3B", background: "rgba(156,255,59,0.1)", padding: "2px 6px", borderRadius: "3px" }}>RESUME_URL</code> at the top of <code style={{ color: "#9CFF3B", background: "rgba(156,255,59,0.1)", padding: "2px 6px", borderRadius: "3px" }}>ResumePage.jsx</code>
            </div>

            {/* Quick stats from resume while PDF loads */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "12px", width: "100%", maxWidth: "600px", marginTop: "12px" }}>
              {[
                { icon: "🎓", label: "Education", value: "Business Marketing Diploma, Seneca Polytechnic · GPA 3.6" },
                { icon: "💼", label: "Experience", value: "3 roles across marketing, healthcare, and finance" },
                { icon: "📜", label: "Certifications", value: "GA4, HubSpot, Google Digital Marketing" },
                { icon: "📍", label: "Location", value: "Toronto, ON — Open to opportunities" },
              ].map(item => (
                <div key={item.label} className="card" style={{ padding: "16px", textAlign: "left" }}>
                  <div style={{ fontSize: "20px", marginBottom: "8px" }}>{item.icon}</div>
                  <div className="px" style={{ fontSize: "7px", color: "#9CFF3B", marginBottom: "6px" }}>{item.label}</div>
                  <div style={{ fontSize: "11px", color: "#6b7a8d", lineHeight: 1.75 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
