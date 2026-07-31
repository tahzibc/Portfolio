// ============================================================
// CaseStudiesPage.jsx — Academic & Professional Case Studies
// ✏️  To swap the embedded viewer: upload PPTX files to
//     Google Slides, publish as embed, paste the src URL below
// ============================================================

import { useState } from "react";

// ============================================================
// ✏️  CASE STUDIES DATA
// To embed a file:
//   1. Upload the PPTX to Google Drive
//   2. Open it → File → Share → Publish to web → Embed
//   3. Copy the src URL from the iframe code
//   4. Paste it into the embedUrl field below
// ============================================================
const CASE_STUDIES = [
  {
    id: 1,
    title: "McCain Pizza Pockets — 2026 Marketing Plan",
    client: "McCain Foods",
    type: "Full Marketing Plan",
    color: "#9CFF3B",
    tag: "Marketing Strategy",
    icon: "📋",
    summary: "A comprehensive 2026 marketing plan for McCain Pizza Pockets targeting health-conscious busy mothers aged 25–45. Covers brand positioning, full 4P strategy, IMC plan, CSR initiatives, and a detailed budget and implementation timeline.",
    highlights: [
      "Revenue objective: 6% sales growth over 2025",
      "New product line: Plant-based, gluten-free, high-protein variants",
      "New flavours: Butter Chicken, Korean BBQ",
      "50% of incremental budget allocated to digital marketing",
      "Distribution expanded to non-traditional channels (Instacart, Uber Eats, Staples)",
      "CSR strategy and eco-friendly packaging included",
    ],
    skills: ["Marketing Planning", "Brand Positioning", "IMC Strategy", "Pricing", "Distribution"],
    embedUrl: "https://docs.google.com/presentation/d/e/2PACX-1vT_tHN2-isluxSpgbONYViYEvYNr0TEVfixdHEFIrgbnqnmuW4ZsW2Mvw5qWl_ZKg/pubembed?start=false&loop=false&delayms=3000&slide=id.p1", // ✏️ Paste Google Slides embed URL here
    file: "Black_and_White_Modern_Marketing_Plan_Presentation.pptx",
  },
  {
    id: 2,
    title: "FOX HOME Canada — Market Research Report",
    client: "FOX HOME Canada",
    type: "Marketing Research",
    color: "#00e5ff",
    tag: "Market Research",
    icon: "🔍",
    summary: "End-to-end market research project to determine how FOX HOME should expand into the Canadian homeware market. Methodology included a 1,000-person online survey, focus groups in Toronto and Vancouver, in-store observations, and secondary data analysis.",
    highlights: [
      "1,000 consumer survey, focus groups, observational research",
      "71% of consumers prefer eco-friendly or ethically sourced products",
      "62% prefer buying homeware online — recommended e-commerce-first entry",
      "Identified gap: stylish, ethical, mid-priced brand (between IKEA and Structube)",
      "Sales forecast: $1.2M e-commerce Year 1 → $3.4M Year 3",
      "Recommended kitchenware and textiles as primary entry categories",
    ],
    skills: ["Market Research", "Consumer Insights", "Competitive Analysis", "Sales Forecasting"],
    embedUrl: "https://docs.google.com/presentation/d/e/2PACX-1vS3rS4Y1oZwOwW_EgGNeIwkOmld6kAvpPAMyg2LMBdMaYqbRqRLFmtMwnae0c3x2w/pubembed?start=false&loop=false&delayms=3000&slide=id.p1",
    file: "FOX_HOME_Canada_Marketing_Research.pptx",
  },
  {
    id: 3,
    title: "FOX HOME Canada — Consumer Survey Design",
    client: "FOX HOME Canada",
    type: "Primary Research",
    color: "#b46ef5",
    tag: "Consumer Research",
    icon: "📊",
    summary: "Designed a structured 15-question consumer survey instrument for FOX HOME Canada to understand shopping behaviour, brand awareness, product preferences, and pricing expectations across Canadian homeware buyers.",
    highlights: [
      "5 research sections: Customer Profile, Shopping Preferences, Brand Awareness, Product Expectations, Final Thoughts",
      "Designed to capture demographic, behavioural, and attitudinal data",
      "Informed the broader FOX HOME market entry strategy",
      "Collaborative group research project — contributed to survey structure and question design",
    ],
    skills: ["Survey Design", "Primary Research", "Consumer Behaviour", "Data Collection"],
    embedUrl: "https://docs.google.com/presentation/d/e/2PACX-1vSV7bBgFc63KU1I2K3srQcneLJ0ls3sQCu_TPBPmF62-uuO57DsO1NdShLTe1oKEA/pubembed?start=false&loop=false&delayms=3000&slide=id.p1",
    file: "FOX_HOME_Canada_Consumer_Survey.pptx",
  },
  {
    id: 4,
    title: "KitKat Ramadan Iftar Bar — Campaign Analysis",
    client: "Nestlé / KitKat Canada",
    type: "Campaign Analysis",
    color: "#ffd700",
    tag: "Social Media Campaign",
    icon: "📣",
    summary: "In-depth analysis of the KitKat Ramadan Iftar Bar campaign by Nestlé Canada and agency Zulu Alpha Kilo. Examined how cultural sensitivity and product innovation drove viral engagement during Ramadan, generating 2M+ impressions in the first week.",
    highlights: [
      "2M+ social media impressions in week one",
      "Target audience: Muslim Canadians aged 14–50+ in multicultural urban centres",
      "Product: 30-piece bar designed for 30 days of Ramadan — one piece per Iftar",
      "Campaign positioned KitKat as a culturally aware, inclusive brand",
      "Consumer response so positive the bar was relaunched in subsequent years",
      "Demonstrates the ROI of culturally relevant, audience-first marketing",
    ],
    skills: ["Campaign Analysis", "Audience Targeting", "Cultural Marketing", "Social Media"],
    embedUrl: "https://docs.google.com/presentation/d/e/2PACX-1vT6dNFBEUJg7G9t2k0mQnZYKybZ22mNFdX859ffgjbx75iv3KLz6-CCla6gQCEoFg/pubembed?start=false&loop=false&delayms=3000&slide=id.p1",
    file: "Social_Media.pptx",
  },
  {
    id: 5,
    title: "Facebook & Digital Privacy — Platform Analysis",
    client: "Academic Research",
    type: "Digital Marketing Research",
    color: "#ff6b9d",
    tag: "Digital Marketing",
    icon: "🔒",
    summary: "Research presentation examining Facebook's data collection practices, privacy policy, advertising model, and impact on user mental health. Evaluated both the business value of Meta's data strategy and the ethical implications for users.",
    highlights: [
      "Analysed how Facebook uses personal, device, location, and behavioural data",
      "Examined the Cambridge Analytica case as a privacy case study",
      "Explored the mental health impact: increased anxiety vs. improved social connection",
      "Assessed Meta's advertising model — how user data translates to ad revenue",
      "Applied digital privacy frameworks studied in coursework",
    ],
    skills: ["Digital Marketing", "Platform Analysis", "Data Ethics", "Research & Writing"],
    embedUrl: "https://docs.google.com/presentation/d/e/2PACX-1vRtPASFKdbrzD_rTC1ceiqiEfnnj_YeLwiUKI_BINvgOL-SsIP9vIqAJeoorpCwig/pubembed?start=false&loop=false&delayms=3000&slide=id.p1",
    file: "Purple_And_White_Creative_About_Digital_Marketing_Presentation.pptx",
  },
];

export default function CaseStudiesPage() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("All");

  const TYPES = ["All", "Full Marketing Plan", "Marketing Research", "Primary Research", "Campaign Analysis", "Digital Marketing Research"];
  const filtered = filter === "All" ? CASE_STUDIES : CASE_STUDIES.filter(c => c.type === filter);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingBottom: "80px" }}>
{/* Header */}
<div
  style={{
    padding: "60px 32px 40px",
    maxWidth: "1100px",
    margin: "0 auto",
    textAlign: "center",
  }}
>
  <div
    className="px"
    style={{
      fontSize: "8px",
      color: "rgba(156,255,59,0.6)",
      letterSpacing: "3px",
      marginBottom: "16px",
    }}
  >
    // STRATEGIC WORK
  </div>

  <h1
    className="px"
    style={{
      fontSize: "clamp(16px,3.5vw,28px)",
      color: "#fff",
      lineHeight: 1.4,
      marginBottom: "14px",
    }}
  >
    Case Studies &amp;
    <br />
    <span className="neon">Academic Projects</span>
  </h1>

  <p
    style={{
      fontSize: "14px",
      color: "#6b7a8d",
      maxWidth: "620px",
      lineHeight: 1.9,
      margin: "0 auto",
    }}
  >
    Real marketing briefs, research projects, and campaign analyses completed
    during my Business Marketing diploma at Seneca Polytechnic. Each project
    demonstrates applied strategy, research methodology, and structured
    thinking.
  </p>
</div>

      {/* Filter */}
      <div style={{ padding: "0 32px 36px", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {TYPES.map(t => (
            <button key={t} onClick={() => setFilter(t)} style={{
              padding: "7px 14px", borderRadius: "4px",
              border: `1px solid ${filter === t ? "#9CFF3B" : "rgba(255,255,255,0.1)"}`,
              background: filter === t ? "rgba(156,255,59,0.1)" : "transparent",
              color: filter === t ? "#9CFF3B" : "#6b7a8d",
              fontFamily: "'Space Mono', monospace", fontSize: "10px",
              cursor: "pointer", transition: "all 0.18s",
            }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 32px", display: "flex", flexDirection: "column", gap: "20px" }}>
        {filtered.map(cs => (
          <div
            key={cs.id}
            className="card hover-lift"
            style={{ border: `1px solid ${cs.color}1a`, overflow: "hidden", cursor: "pointer" }}
            onClick={() => setActive(active?.id === cs.id ? null : cs)}
            onMouseEnter={e => { e.currentTarget.style.borderColor = `${cs.color}44`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = `${cs.color}1a`; }}
          >
            {/* Card header */}
            <div style={{ padding: "24px", display: "flex", gap: "20px", alignItems: "flex-start", flexWrap: "wrap" }}>
              {/* Icon */}
              <div style={{
                width: "52px", height: "52px", borderRadius: "8px", flexShrink: 0,
                background: `${cs.color}12`, border: `1px solid ${cs.color}44`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px",
              }}>
                {cs.icon}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: "200px" }}>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center", marginBottom: "8px" }}>
                  <span style={{ fontSize: "9px", padding: "3px 9px", border: `1px solid ${cs.color}55`, borderRadius: "3px", color: cs.color, fontFamily: "'Press Start 2P', monospace" }}>
                    {cs.tag}
                  </span>
                  <span style={{ fontSize: "10px", color: "#5a6a7a" }}>{cs.client}</span>
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#dce8f0", marginBottom: "8px", lineHeight: 1.4 }}>
                  {cs.title}
                </h3>
                <p style={{ fontSize: "12px", color: "#6b7a8d", lineHeight: 1.8 }}>{cs.summary}</p>

                {/* Skills */}
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "12px" }}>
                  {cs.skills.map(s => (
                    <span key={s} style={{ fontSize: "9px", padding: "3px 9px", border: "1px solid rgba(255,255,255,0.09)", borderRadius: "3px", color: "#5a6a7a" }}>{s}</span>
                  ))}
                </div>
              </div>

              {/* Expand toggle */}
              <div style={{ color: cs.color, fontSize: "18px", flexShrink: 0, transition: "transform 0.2s", transform: active?.id === cs.id ? "rotate(90deg)" : "rotate(0)" }}>
                ▶
              </div>
            </div>

            {/* Expanded view */}
            {active?.id === cs.id && (
              <div style={{ borderTop: `1px solid ${cs.color}22`, background: "rgba(0,0,0,0.2)" }}
                onClick={e => e.stopPropagation()}>

                <div style={{ padding: "28px", display: "flex", gap: "28px", flexWrap: "wrap" }}>

                  {/* Key highlights */}
                  <div style={{ flex: "1 1 280px" }}>
                    <div className="px" style={{ fontSize: "7px", color: cs.color, letterSpacing: "2px", marginBottom: "14px" }}>
                      KEY HIGHLIGHTS
                    </div>
                    <ul style={{ paddingLeft: "0", listStyle: "none" }}>
                      {cs.highlights.map((h, i) => (
                        <li key={i} style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "flex-start" }}>
                          <span style={{ color: cs.color, flexShrink: 0, marginTop: "2px" }}>▸</span>
                          <span style={{ fontSize: "12px", color: "#8899aa", lineHeight: 1.8 }}>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Embed or placeholder */}
                  <div style={{ flex: "1 1 340px", minHeight: "280px" }}>
                    <div className="px" style={{ fontSize: "7px", color: cs.color, letterSpacing: "2px", marginBottom: "14px" }}>
                      PRESENTATION
                    </div>
                    {cs.embedUrl ? (
                      <iframe
                        src={cs.embedUrl}
                        width="100%"
                        height="360"
                        style={{ border: `1px solid ${cs.color}33`, borderRadius: "6px" }}
                        allowFullScreen
                        title={cs.title}
                      />
                    ) : (
                      /* ✏️ This placeholder shows until you add the Google Slides embed URL */
                      <div style={{
                        height: "280px", border: `1px dashed ${cs.color}44`,
                        borderRadius: "8px", display: "flex", flexDirection: "column",
                        alignItems: "center", justifyContent: "center", gap: "14px",
                        background: `${cs.color}05`,
                      }}>
                        <span style={{ fontSize: "32px" }}>📊</span>
                        <div className="px" style={{ fontSize: "7px", color: cs.color, textAlign: "center", lineHeight: 1.8 }}>
                          {cs.file}
                        </div>
                        <div style={{ fontSize: "11px", color: "#5a6a7a", textAlign: "center", maxWidth: "240px", lineHeight: 1.7 }}>
                          Upload to Google Slides and paste the embed URL in CaseStudiesPage.jsx to display here
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <div style={{ maxWidth: "1100px", margin: "32px auto 0", padding: "0 32px" }}>
        <div className="card" style={{ padding: "20px", display: "flex", alignItems: "center", gap: "14px", border: "1px solid rgba(156,255,59,0.1)" }}>
          <span style={{ fontSize: "20px" }}>💡</span>
          <div style={{ fontSize: "12px", color: "#5a6a7a", lineHeight: 1.8 }}>
            All projects completed as part of the <span style={{ color: "#9CFF3B" }}>Business Marketing diploma at Seneca Polytechnic</span> (GPA 3.6). Real briefs, real research, real deliverables.
          </div>
        </div>
      </div>
    </div>
  );
}
