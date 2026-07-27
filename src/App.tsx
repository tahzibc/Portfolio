import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// ✏️  PERSONALIZATION — Tahzib Chowdhury
// ============================================================
const CONFIG = {
  playerName:     "TAHZIB_C",
  name:           "Tahzib Chowdhury",
  role:           "Marketing Coordinator",
  tagline:        "I solve business problems with strategy, creativity, and data.",
  email:          "7ahzib@gmail.com",
  phone:          "+1 365-323-6747",
  location:       "Toronto, ON",
  linkedin:       "https://linkedin.com/in/tahzibchowdhury",
  portfolioUrl:   "https://tahzibc.com",
  resumeUrl:      "https://github.com/tahzibc/Portfolio/blob/main/Tahzib%20Chowdhury%20-%20Resume.pdf?raw=true",   // ← swap for direct PDF link when ready
  caseStudiesUrl: "#",   // ← swap when case studies are added
};

// ============================================================
// ✏️  WORK EXPERIENCE  (shown in Portfolio section)
// ============================================================
const EXPERIENCE = [
  {
    role:    "Marketing & Social Media Coordinator",
    company: "Bruvanz (Bravanz Café)",
    period:  "Jan 2023 – Present",
    color:   "#9CFF3B",
    bullets: [
      "Manage Instagram and Facebook content, publishing ~10 promotional posts per month.",
      "Built and maintain the Bruvanz website — content, updates, and ongoing site maintenance.",
      "Design promotional materials and menu graphics keeping brand visuals consistent across print and digital.",
      "Plan and execute targeted digital ad campaigns to drive customer engagement and visibility.",
    ],
  },
  {
    role:    "Administrative Assistant",
    company: "OSTEO Pain Health Care",
    period:  "March 2026 – Present",
    color:   "#00e5ff",
    bullets: [
      "Design promotional posters and manage ad postings to support clinic marketing and patient outreach.",
      "Coordinate hiring for practitioner roles — posting job listings and scheduling candidate interviews.",
      "Oversee patient scheduling, appointment booking, and front-desk operations.",
      "Process billing, insurance paperwork, and patient records with accuracy and confidentiality.",
    ],
  },
  {
    role:    "Client Services & Tax Assistant",
    company: "MZA CPA Professional Corporation",
    period:  "Feb 2025 – April 2026",
    color:   "#b46ef5",
    bullets: [
      "Assisted 300+ clients with tax inquiries, appointment scheduling, and document processing.",
      "Prepared and reviewed 150+ tax forms while managing client interactions with accuracy and discretion.",
    ],
  },
];

// ============================================================
// ✏️  CERTIFICATIONS
// ============================================================
const CERTS = [
  { name: "Google Analytics Certification (GA4)",                       icon: "📊", color: "#ffd700" },
  { name: "HubSpot Content Marketing & Social Media",                    icon: "🧡", color: "#ff6b9d" },
  { name: "Marketplace Business Simulations — Marketing Simulations",    icon: "🎮", color: "#9CFF3B" },
  { name: "Google Digital Marketing & E-commerce Certificate (In Progress)", icon: "🔄", color: "#00e5ff" },
];

// ============================================================
// ✏️  REAL TOOLS from resume
// ============================================================
const TOOLS = [
  "Meta Business Suite","Meta Ads Manager","Google Analytics (GA4)","Google Ads",
  "Canva","Shopify","Wix","HubSpot",
  "Microsoft 365","Google Workspace","ChatGPT / Claude","Instagram","Facebook",
];

// ============================================================
// ✏️  CHALLENGE QUESTIONS
// ============================================================
const LEVELS = [
  {
    id: 1, code: "01", title: "THE FIRST MOVE", category: "Strategy",
    color: "#9CFF3B", icon: "🎯",
    scenario: "Your company launched a new product 30 days ago. Traffic is decent, but sales are 42% below target. The CEO wants quick action. What do you do first?",
    options: [
      { id: "A", text: "Increase ad spend immediately" },
      { id: "B", text: "Redesign the full website" },
      { id: "C", text: "Study the data and identify the real drop-off point" },
      { id: "D", text: "Post more frequently on Instagram" },
    ],
    correct: "C",
    correctFeedback: "Correct. Great marketing starts with diagnosis, not panic.",
    wrongFeedback:   "Not my first move. Acting before understanding the problem wastes budget.",
    explanation: "Before spending more money, I check funnel data, conversion points, audience behaviour, traffic quality, landing page performance, and messaging alignment. Find the real bottleneck first — then choose a tactic.",
    xp: 100, skill: "Strategy",
    achievement: "Strategic Thinker", achievementIcon: "🧠", achievementColor: "#9CFF3B",
  },
  {
    id: 2, code: "02", title: "KNOW YOUR PEOPLE", category: "Audience",
    color: "#b46ef5", icon: "👥",
    scenario: "You're launching a B2B SaaS tool for project management. Budget is limited. Which audience segment do you prioritise first?",
    options: [
      { id: "A", text: "Everyone who uses project management software" },
      { id: "B", text: "SME operations managers at 10–50 person companies" },
      { id: "C", text: "Fortune 500 enterprise IT directors" },
      { id: "D", text: "Freelancers looking for free tools" },
    ],
    correct: "B",
    correctFeedback: "Exactly right. Narrow beats broad when budget is limited.",
    wrongFeedback:   "Too broad or too mismatched. Limited budget means maximum focus.",
    explanation: "SME operations managers have real budget pain, faster buying decisions than enterprise, and genuine need for a tool that scales with them. Marketing to everyone means converting no one. Niche down, dominate, then expand.",
    xp: 100, skill: "Analytics",
    achievement: "Audience Whisperer", achievementIcon: "🎯", achievementColor: "#b46ef5",
  },
  {
    id: 3, code: "03", title: "BUILD & ALLOCATE", category: "Campaign",
    color: "#00e5ff", icon: "💰",
    scenario: "You have a $25,000 campaign budget and 90 days to generate leads. Which allocation makes the most strategic sense?",
    options: [
      { id: "A", text: "$25k all on paid social — fast reach, measurable" },
      { id: "B", text: "Split evenly: $5k across 5 channels simultaneously" },
      { id: "C", text: "SEO $5k + Paid Ads $12k + Email $4k + Content $4k" },
      { id: "D", text: "Spend it all on a single influencer campaign" },
    ],
    correct: "C",
    correctFeedback: "Solid allocation. Paid drives immediate leads, content and SEO build long-term.",
    wrongFeedback:   "That approach leaves gaps. Balanced multi-channel beats single-channel at this budget.",
    explanation: "Paid ads create immediate pipeline. Email converts warm leads cheaply. Content and SEO compound over time and reduce cost-per-lead long-term. Splitting evenly dilutes impact. Betting everything on one channel is high risk.",
    xp: 100, skill: "Paid Ads",
    achievement: "Budget Commander", achievementIcon: "💰", achievementColor: "#00e5ff",
  },
  {
    id: 4, code: "04", title: "WHEN THINGS GO WRONG", category: "Crisis",
    color: "#ff6b9d", icon: "🚨",
    scenario: "Your CTR dropped 40% overnight. The client is panicking and wants to pause all campaigns immediately. What is your first move?",
    options: [
      { id: "A", text: "Pause everything immediately to stop the bleeding" },
      { id: "B", text: "Double the budget to regain lost impressions" },
      { id: "C", text: "Check for platform algorithm changes, ad fatigue, and audience overlap before deciding" },
      { id: "D", text: "Change the creative immediately and relaunch" },
    ],
    correct: "C",
    correctFeedback: "Correct. Calm diagnosis beats panic response every time.",
    wrongFeedback:   "Reacting without data can make the situation worse, not better.",
    explanation: "A CTR drop has many causes: ad fatigue, audience saturation, platform algorithm update, a competitor move, or even a tracking error. Pausing costs momentum. Doubling spend on broken ads wastes money. Diagnose before you act — and reassure the client with a clear action plan.",
    xp: 100, skill: "Strategy",
    achievement: "Crisis Navigator", achievementIcon: "🚨", achievementColor: "#ff6b9d",
  },
  {
    id: 5, code: "05", title: "READ. INTERPRET. ACT.", category: "Analytics",
    color: "#ffd700", icon: "📊",
    scenario: "Your dashboard shows: 12,000 sessions | 3.2% conversion rate | Avg session 1m 10s | Bounce rate 74% | Top traffic: organic search. What does this tell you?",
    options: [
      { id: "A", text: "Everything is fine — organic traffic is strong" },
      { id: "B", text: "Traffic quality is good but the page isn't converting — fix the landing experience" },
      { id: "C", text: "Bounce rate is too high — run more paid ads to get better traffic" },
      { id: "D", text: "The conversion rate is fine for organic — no action needed" },
    ],
    correct: "B",
    correctFeedback: "Sharp read. High bounce + low session time = page experience problem, not a traffic problem.",
    wrongFeedback:   "The data points to a conversion problem, not a traffic problem.",
    explanation: "Organic search traffic is high-intent. A 74% bounce rate and 70-second session mean visitors aren't finding what they expected. The fix is on the page: clearer headline, better CTA, faster load, stronger value prop. More traffic to a broken page wastes every penny.",
    xp: 100, skill: "Analytics",
    achievement: "Data Driven", achievementIcon: "📈", achievementColor: "#ffd700",
  },
];

const BOOT_LINES = [
  "Initializing portfolio challenge…",
  "Loading marketing scenarios…",
  "Calibrating strategy engine…",
  "Scanning for hiring managers…",
  "All systems go.",
  "Ready.",
];

const ALL_SKILLS = ["Strategy","Analytics","SEO","Paid Ads","Content","Email","Social Media","Branding"];

// ============================================================
// GLOBAL STYLES
// ============================================================
const GlobalStyles = () => (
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

    @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes glitch{
      0%,87%,100%{text-shadow:0 0 8px var(--neon),0 0 24px var(--neon-glow);transform:skewX(0)}
      88%{text-shadow:-3px 0 #ff6b9d,3px 0 #00e5ff;transform:skewX(-2deg)}
      90%{text-shadow:3px 0 #ff6b9d,-3px 0 #00e5ff;transform:skewX(2deg)}
      92%{text-shadow:0 0 8px var(--neon);transform:skewX(0)}
    }
    @keyframes pulseBtn{
      0%,100%{box-shadow:0 0 18px var(--neon-glow),0 4px 0 #3a6600}
      50%{box-shadow:0 0 38px rgba(156,255,59,0.55),0 4px 0 #3a6600}
    }
    @keyframes flicker{0%,100%,91%,95%{opacity:1}92%{opacity:0.62}94%{opacity:0.82}}
    @keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}
    @keyframes xpPop{0%{transform:translate(-50%,-50%) scale(0.4);opacity:0}35%{transform:translate(-50%,-80%) scale(1.25);opacity:1}100%{transform:translate(-50%,-130%) scale(1);opacity:0}}
    @keyframes badgePop{0%{transform:scale(0.3) rotate(-20deg);opacity:0}60%{transform:scale(1.2) rotate(6deg);opacity:1}100%{transform:scale(1) rotate(0);opacity:1}}
    @keyframes confetti{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(110px) rotate(600deg);opacity:0}}
    @keyframes levelGlow{0%,100%{box-shadow:0 0 6px rgba(156,255,59,0.22)}50%{box-shadow:0 0 20px rgba(156,255,59,0.5),0 0 40px rgba(156,255,59,0.12)}}
    @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
    @keyframes slideIn{from{transform:translateX(-12px);opacity:0}to{transform:translateX(0);opacity:1}}
    @keyframes borderPulse{0%,100%{border-color:rgba(156,255,59,0.18)}50%{border-color:rgba(156,255,59,0.45)}}

    .fade-up{animation:fadeUp 0.5s ease both}
    .fade-in{animation:fadeIn 0.4s ease both}
    .glitch{animation:glitch 5s infinite;display:inline-block}
    .flicker{animation:flicker 7s infinite}
    .slide-in{animation:slideIn 0.35s ease both}

    .btn{font-family:'Press Start 2P',monospace;cursor:pointer;border:none;transition:all 0.15s;letter-spacing:1px}
    .btn-neon{background:var(--neon);color:#000;font-size:11px;box-shadow:0 0 18px var(--neon-glow),0 4px 0 #3a6600;animation:pulseBtn 2.5s infinite}
    .btn-neon:hover{background:#b8ff5a;transform:translateY(-2px);box-shadow:0 0 34px rgba(156,255,59,0.6),0 4px 0 #3a6600}
    .btn-neon:active{transform:translateY(2px);box-shadow:0 0 12px var(--neon-glow),0 1px 0 #3a6600}
    .btn-outline{background:transparent;color:var(--neon);font-size:9px;border:1px solid var(--neon);font-family:'Press Start 2P',monospace}
    .btn-outline:hover{background:rgba(156,255,59,0.1);box-shadow:0 0 14px var(--neon-glow)}
    .btn-ghost{background:transparent;color:var(--muted);border:1px solid rgba(255,255,255,0.12);font-family:'Space Mono',monospace;font-size:12px;cursor:pointer;transition:all 0.15s}
    .btn-ghost:hover{color:var(--text);border-color:rgba(255,255,255,0.28)}
    .btn-purple{background:rgba(180,110,245,0.1);color:var(--purple);border:1px solid rgba(180,110,245,0.3);font-family:'Space Mono',monospace;font-size:11px;cursor:pointer;transition:all 0.15s}
    .btn-purple:hover{background:rgba(180,110,245,0.2);border-color:var(--purple)}

    .ans{background:rgba(14,20,30,0.9);border:1px solid rgba(255,255,255,0.08);color:var(--text);font-family:'Space Mono',monospace;font-size:13px;cursor:pointer;text-align:left;width:100%;padding:14px 18px;border-radius:6px;transition:border-color 0.15s,background 0.15s,transform 0.15s}
    .ans:hover:not(:disabled){border-color:var(--neon);background:rgba(156,255,59,0.06);transform:translateX(5px)}
    .ans.correct{border-color:var(--neon)!important;background:rgba(156,255,59,0.1)!important;color:var(--neon)}
    .ans.wrong{border-color:#ff4444!important;background:rgba(255,68,68,0.07)!important;animation:shake 0.45s ease}
    .ans.faded{opacity:0.35;pointer-events:none}
    .ans:disabled{pointer-events:none}

    .card{background:var(--card);border:1px solid var(--border-d);border-radius:8px;backdrop-filter:blur(10px)}
    .card-neon{background:var(--card);border:1px solid var(--border);border-radius:8px;box-shadow:0 0 24px rgba(156,255,59,0.04)}

    .chip{font-size:9px;padding:4px 10px;border-radius:3px;border:1px solid rgba(255,255,255,0.08);color:var(--muted);transition:all 0.35s;white-space:nowrap}
    .chip.on{border-color:var(--neon);color:var(--neon);background:rgba(156,255,59,0.09);box-shadow:0 0 8px rgba(156,255,59,0.18)}

    .mission{border-radius:6px;padding:10px;transition:background 0.2s}
    .mission.done{background:rgba(156,255,59,0.04)}
    .mission.active{background:rgba(156,255,59,0.07);border:1px solid rgba(156,255,59,0.35);animation:levelGlow 2.5s infinite}
    .mission.locked{opacity:0.42}

    .hover-lift{transition:transform 0.2s,border-color 0.2s,box-shadow 0.2s}
    .hover-lift:hover{transform:translateY(-4px);box-shadow:0 12px 36px rgba(0,0,0,0.35)}

    .rec-link{display:flex;align-items:center;gap:12px;padding:13px 18px;border-radius:6px;border:1px solid rgba(255,255,255,0.08);color:var(--text);text-decoration:none;font-size:13px;transition:all 0.18s}
    .rec-link:hover{border-color:var(--neon);background:rgba(156,255,59,0.06);transform:translateX(4px)}

    .exp-card{border-left:3px solid;padding:18px 20px;border-radius:0 8px 8px 0;margin-bottom:14px;transition:all 0.2s}
    .exp-card:hover{transform:translateX(4px)}

    @media(max-width:1100px){.layout{flex-direction:column!important}.sidebar-l,.sidebar-r{width:100%!important}.sidebar-l{order:2}.sidebar-r{order:3}.main-panel{order:1}}
    @media(max-width:640px){.nav-r{gap:8px!important}.skip-btn{font-size:9px!important;padding:8px 12px!important}}
  `}</style>
);

// ============================================================
// CONFETTI
// ============================================================
const CC = ["#9CFF3B","#b46ef5","#00e5ff","#ffd700","#ff6b9d","#fff"];
const Confetti = ({ active }) => {
  if (!active) return null;
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9500,overflow:"hidden"}}>
      {Array.from({length:42}).map((_,i)=>(
        <div key={i} style={{
          position:"absolute",left:`${Math.random()*100}%`,top:"-16px",
          width:Math.random()*7+3+"px",height:Math.random()*7+3+"px",
          background:CC[Math.floor(Math.random()*CC.length)],
          borderRadius:Math.random()>0.5?"50%":"2px",
          animation:`confetti ${0.9+Math.random()*1.4}s ease ${Math.random()*0.6}s forwards`,
        }}/>
      ))}
    </div>
  );
};

// ============================================================
// XP POP
// ============================================================
const XPPop = ({ amount, show }) => show ? (
  <div style={{position:"absolute",top:"50%",left:"50%",fontFamily:"'Press Start 2P',monospace",fontSize:"20px",color:"#9CFF3B",pointerEvents:"none",zIndex:200,textShadow:"0 0 12px #9CFF3B",animation:"xpPop 1.3s ease forwards"}}>
    +{amount} XP
  </div>
) : null;

// ============================================================
// CURSOR SPARKLE
// ============================================================
const CursorSparkle = () => {
  const [sparks, setSparks] = useState([]);
  const ctr = useRef(0);
  useEffect(()=>{
    const h=(e)=>{
      if(Math.random()>0.82){
        const id=ctr.current++;
        setSparks(p=>[...p,{id,x:e.clientX,y:e.clientY}]);
        setTimeout(()=>setSparks(p=>p.filter(s=>s.id!==id)),550);
      }
    };
    window.addEventListener("mousemove",h);
    return ()=>window.removeEventListener("mousemove",h);
  },[]);
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:7999}}>
      {sparks.map(s=>(
        <div key={s.id} style={{position:"fixed",left:s.x,top:s.y,width:"5px",height:"5px",borderRadius:"50%",background:"#9CFF3B",boxShadow:"0 0 7px #9CFF3B",transform:"translate(-50%,-50%)",animation:"xpPop 0.55s ease forwards",pointerEvents:"none"}}/>
      ))}
    </div>
  );
};

// ============================================================
// BOOT SCREEN
// ============================================================
const BootScreen = ({ onDone }) => {
  const [lines,setLines]=useState([]);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    let i=0;
    const next=()=>{
      if(i>=BOOT_LINES.length){setTimeout(()=>setReady(true),200);setTimeout(onDone,750);return;}
      setLines(p=>[...p,BOOT_LINES[i++]]);
      setTimeout(next,i===BOOT_LINES.length?280:440+Math.random()*200);
    };
    setTimeout(next,320);
  },[]);
  return (
    <div style={{position:"fixed",inset:0,background:"#03070b",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:9800}}>
      <div style={{width:"min(460px,90vw)"}}>
        <div className="px neon flicker" style={{fontSize:"14px",textAlign:"center",marginBottom:"32px",letterSpacing:"1px"}}>&gt;_ TAHZIB_C</div>
        <div className="card-neon" style={{padding:"26px",minHeight:"185px"}}>
          {lines.map((ln,i)=>(
            <div key={i} style={{color:ln==="Ready."?"#9CFF3B":"#8899aa",fontSize:"13px",marginBottom:"9px",animation:`fadeUp 0.3s ease ${i*0.04}s both`}}>
              <span style={{color:"#9CFF3B",marginRight:"10px"}}>&gt;</span>{ln}
              {i===lines.length-1&&!ready&&<span style={{color:"#9CFF3B",animation:"blink 1s infinite",marginLeft:"4px"}}>█</span>}
            </div>
          ))}
        </div>
        <button className="btn btn-ghost" onClick={onDone} style={{marginTop:"18px",padding:"8px 16px",borderRadius:"4px",fontSize:"10px",display:"block",marginLeft:"auto"}}>SKIP INTRO ›</button>
      </div>
    </div>
  );
};

// ============================================================
// NAVBAR
// ============================================================
const Navbar = ({ recruiter, onToggleRecruiter }) => (
  <nav style={{position:"sticky",top:0,zIndex:600,background:"rgba(7,11,15,0.96)",borderBottom:"1px solid rgba(156,255,59,0.13)",padding:"0 20px",height:"52px",display:"flex",alignItems:"center",justifyContent:"space-between",backdropFilter:"blur(14px)"}}>
    <div className="px neon flicker" style={{fontSize:"12px",letterSpacing:"1px"}}>&gt;_ TAHZIB_C</div>
    <div className="nav-r" style={{display:"flex",alignItems:"center",gap:"14px"}}>
      <button onClick={onToggleRecruiter} className="btn btn-purple" style={{padding:"7px 14px",borderRadius:"4px",fontSize:"10px",letterSpacing:"0.5px",...(recruiter?{background:"rgba(180,110,245,0.2)",borderColor:"#b46ef5"}:{})}}>
        {recruiter?"◉":"○"} RECRUITER MODE
      </button>
      <div style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"11px",color:"#5a6a7a"}}>
        <span>🔊</span><span style={{color:"#9CFF3B"}}>ON</span>
      </div>
      <a href="#portfolio" className="btn btn-outline skip-btn" style={{padding:"8px 16px",borderRadius:"4px",textDecoration:"none",display:"inline-block",whiteSpace:"nowrap"}}>
        SKIP TO PORTFOLIO →
      </a>
    </div>
  </nav>
);

// ============================================================
// MISSION SIDEBAR
// ============================================================
const MISSION_META = [
  {code:"01",title:"STRATEGY", sub:"The First Move"},
  {code:"02",title:"AUDIENCE", sub:"Know Your People"},
  {code:"03",title:"CAMPAIGN", sub:"Build & Allocate"},
  {code:"04",title:"CRISIS",   sub:"When Things Go Wrong"},
  {code:"05",title:"ANALYTICS",sub:"Read. Interpret. Act."},
];

const MissionSidebar = ({ activeId, completedIds, progress }) => (
  <div className="sidebar-l card" style={{width:"236px",flexShrink:0,padding:"16px",display:"flex",flexDirection:"column",gap:"2px"}}>
    <div className="px" style={{fontSize:"7px",color:"#5a6a7a",letterSpacing:"2px",marginBottom:"14px"}}>MISSION LEVELS</div>
    {MISSION_META.map((m,i)=>{
      const id=i+1;
      const done=completedIds.includes(id);
      const active=activeId===id;
      const locked=!done&&!active;
      const cls=done?"done":active?"active":"locked";
      return (
        <div key={m.code}>
          <div className={`mission ${cls}`} style={{display:"flex",alignItems:"center",gap:"10px"}}>
            <div style={{width:"36px",height:"36px",borderRadius:"4px",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",
              border:done||active?`2px solid ${done?"rgba(156,255,59,0.55)":"#9CFF3B"}`:"2px solid #1e2a38",
              background:done?"rgba(156,255,59,0.12)":active?"rgba(156,255,59,0.08)":"rgba(30,42,56,0.5)"}}>
              {locked?<span style={{fontSize:"13px"}}>🔒</span>
                :done?<span style={{fontSize:"14px"}}>✓</span>
                :<span className="px neon" style={{fontSize:"8px"}}>{m.code}</span>}
            </div>
            <div>
              <div className="px" style={{fontSize:"8px",color:active?"#9CFF3B":done?"rgba(156,255,59,0.65)":"#3a4858",letterSpacing:"1px"}}>{m.title}</div>
              <div style={{fontSize:"10px",color:active||done?"#7a8a9a":"#2a3848",marginTop:"3px"}}>{m.sub}</div>
            </div>
          </div>
          {i<4&&<div style={{marginLeft:"28px",height:"12px",borderLeft:`2px dashed ${done?"rgba(156,255,59,0.3)":"#1e2a38"}`}}/>}
        </div>
      );
    })}
    <div style={{marginLeft:"28px",height:"12px",borderLeft:"2px dashed #1e2a38"}}/>
    <div className={`mission ${completedIds.length>=5?"done":"locked"}`} style={{display:"flex",alignItems:"center",gap:"10px"}}>
      <div style={{width:"36px",height:"36px",borderRadius:"4px",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(255,215,0,0.22)",background:"rgba(255,215,0,0.05)"}}>
        <span style={{fontSize:"18px"}}>🏆</span>
      </div>
      <div>
        <div className="px" style={{fontSize:"8px",color:"rgba(255,215,0,0.45)",letterSpacing:"1px"}}>FINAL LEVEL</div>
        <div style={{fontSize:"10px",color:"rgba(255,215,0,0.28)",marginTop:"3px"}}>THE HIRE ME DECISION</div>
      </div>
    </div>
    <div style={{marginTop:"auto",paddingTop:"22px"}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:"6px"}}>
        <span className="px" style={{fontSize:"7px",color:"#5a6a7a"}}>YOUR PROGRESS</span>
        <span className="px neon" style={{fontSize:"7px"}}>{progress}%</span>
      </div>
      <div style={{background:"#0c1118",height:"7px",borderRadius:"4px",overflow:"hidden"}}>
        <div style={{height:"100%",width:`${progress}%`,background:"linear-gradient(90deg,#9CFF3B,#b8ff5a)",borderRadius:"4px",boxShadow:"0 0 8px rgba(156,255,59,0.4)",transition:"width 0.85s ease"}}/>
      </div>
    </div>
  </div>
);

// ============================================================
// HERO PANEL
// ============================================================
const HeroPanel = ({ onStart }) => (
  <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"44px 32px",textAlign:"center",minHeight:"500px"}}>
    <div className="px fade-up" style={{fontSize:"9px",color:"rgba(156,255,59,0.6)",letterSpacing:"3px",marginBottom:"26px"}}>// WELCOME TO THE CHALLENGE //</div>
    <div style={{animation:"fadeUp 0.5s 0.1s ease both"}}>
      <div className="px" style={{fontSize:"clamp(26px,5vw,52px)",color:"#fff",lineHeight:1.1,letterSpacing:"2px",textShadow:"0 2px 24px rgba(0,0,0,0.8)"}}>BEFORE YOU</div>
      <div className="px glitch neon" style={{fontSize:"clamp(34px,7vw,66px)",lineHeight:1.1,letterSpacing:"2px"}}>HIRE ME…</div>
    </div>
    <div style={{fontSize:"16px",color:"#b8c8d8",marginTop:"22px",marginBottom:"10px",fontWeight:"700",animation:"fadeUp 0.5s 0.2s ease both"}}>Can you solve real marketing challenges?</div>
    <div style={{fontSize:"13px",color:"#5a6a7a",maxWidth:"430px",lineHeight:1.85,marginBottom:"34px",animation:"fadeUp 0.5s 0.3s ease both"}}>
      Step into the shoes of a marketing manager and make decisions that impact real business results.
    </div>
    <div style={{display:"flex",gap:"12px",marginBottom:"38px",flexWrap:"wrap",justifyContent:"center",animation:"fadeUp 0.5s 0.35s ease both"}}>
      {[["🎯","Real Scenarios"],["🧠","Strategic Thinking"],["📊","Prove Your Skills"]].map(([ic,lb])=>(
        <div key={lb} className="card" style={{padding:"14px 18px",display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",minWidth:"108px"}}>
          <span style={{fontSize:"24px"}}>{ic}</span>
          <span style={{fontSize:"10px",color:"#6b7a8d"}}>{lb}</span>
        </div>
      ))}
    </div>
    <button className="btn btn-neon" onClick={onStart} style={{padding:"18px 44px",borderRadius:"6px",animation:"fadeUp 0.5s 0.4s ease both"}}>
      START THE CHALLENGE →
    </button>
    <div style={{marginTop:"16px",fontSize:"12px",color:"#4a5a6a",display:"flex",gap:"6px",animation:"fadeUp 0.5s 0.45s ease both"}}>
      ⏱ TIME REQUIRED: <span style={{color:"#9CFF3B",fontWeight:"700"}}>3 MINUTES</span>
    </div>
  </div>
);

// ============================================================
// CHALLENGE PANEL
// ============================================================
const ChallengePanel = ({ level, onAnswer, answered, selected, isCorrect, onNext, isLast }) => {
  const [showPop,setShowPop]=useState(false);
  const [showConfetti,setShowConfetti]=useState(false);
  const handleClick=(id)=>{
    if(answered)return;
    onAnswer(id);
    if(id===level.correct){
      setShowConfetti(true);setTimeout(()=>setShowConfetti(false),2200);
      setShowPop(true);setTimeout(()=>setShowPop(false),1400);
    }
  };
  return (
    <div style={{padding:"28px 32px",position:"relative"}}>
      <Confetti active={showConfetti}/>
      <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"22px"}}>
        <div className="px" style={{fontSize:"8px",color:level.color,letterSpacing:"1px"}}>LEVEL {level.code}: {level.title}</div>
        <div style={{padding:"3px 9px",border:`1px solid ${level.color}55`,borderRadius:"3px",fontSize:"9px",color:level.color,background:`${level.color}0d`}}>{level.category}</div>
      </div>
      <div style={{background:"rgba(0,229,255,0.03)",border:"1px solid rgba(0,229,255,0.1)",borderRadius:"6px",padding:"18px",marginBottom:"22px"}}>
        <div className="px" style={{fontSize:"8px",color:"#00e5ff",marginBottom:"10px"}}>📋 SCENARIO</div>
        <div style={{fontSize:"14px",lineHeight:1.85,color:"#c0d0e0"}}>{level.scenario}</div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:"10px",marginBottom:"18px"}}>
        {level.options.map(opt=>{
          const cls=!answered?"ans":opt.id===level.correct?"ans correct":opt.id===selected?"ans wrong":"ans faded";
          return (
            <button key={opt.id} className={cls} onClick={()=>handleClick(opt.id)} disabled={answered}>
              <span className="px" style={{fontSize:"9px",color:opt.id===level.correct&&answered?level.color:"rgba(156,255,59,0.5)",marginRight:"12px"}}>{opt.id}.</span>
              {opt.text}
            </button>
          );
        })}
      </div>
      <div style={{position:"relative",height:0}}><XPPop amount={level.xp} show={showPop}/></div>
      {answered&&(
        <div className="slide-in" style={{background:isCorrect?"rgba(156,255,59,0.06)":"rgba(255,68,68,0.06)",border:`1px solid ${isCorrect?"rgba(156,255,59,0.3)":"rgba(255,68,68,0.3)"}`,borderRadius:"6px",padding:"20px"}}>
          <div className="px" style={{fontSize:"9px",color:isCorrect?level.color:"#ff6666",marginBottom:"10px",lineHeight:1.6}}>
            {isCorrect?`✓ ${level.correctFeedback}`:`✗ ${level.wrongFeedback}`}
          </div>
          {isCorrect&&(
            <div style={{display:"inline-flex",alignItems:"center",gap:"6px",background:`${level.color}18`,border:`1px solid ${level.color}`,borderRadius:"3px",padding:"4px 12px",marginBottom:"12px"}}>
              <span className="px" style={{fontSize:"9px",color:level.color}}>+{level.xp} {level.category.toUpperCase()} XP</span>
            </div>
          )}
          <div style={{fontSize:"12px",color:"#7a8a9a",lineHeight:1.9,borderTop:"1px solid rgba(255,255,255,0.06)",paddingTop:"12px",marginTop:"4px"}}>{level.explanation}</div>
          <button className="btn btn-neon" onClick={onNext} style={{marginTop:"18px",padding:"12px 26px",borderRadius:"4px",fontSize:"10px"}}>
            {isLast?"UNLOCK FINAL LEVEL →":`CONTINUE TO LEVEL ${level.id+1} →`}
          </button>
        </div>
      )}
    </div>
  );
};

// ============================================================
// FINAL LEVEL PANEL
// ============================================================
const FinalLevelPanel = ({ score, config }) => (
  <div style={{padding:"40px 32px",textAlign:"center",animation:"fadeUp 0.5s ease"}}>
    <div style={{fontSize:"48px",marginBottom:"16px"}}>🏆</div>
    <div className="px neon" style={{fontSize:"clamp(11px,2.5vw,17px)",letterSpacing:"2px",marginBottom:"8px"}}>CHALLENGE COMPLETE</div>
    <div className="px" style={{fontSize:"9px",color:"#6b7a8d",letterSpacing:"1px",marginBottom:"28px"}}>THE HIRE ME DECISION</div>
    <div className="card-neon" style={{padding:"24px",marginBottom:"28px",textAlign:"left"}}>
      <div className="px" style={{fontSize:"8px",color:"#9CFF3B",marginBottom:"16px",letterSpacing:"1px"}}>YOUR FINAL SCORE</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
        {[["XP EARNED",`${score} / 500`,"#9CFF3B"],["LEVELS CLEARED","5 / 5","#b46ef5"],["ACCURACY",score===500?"100%":score>=300?"60%":"40%","#00e5ff"],["TIME","~3 min","#ffd700"]].map(([l,v,c])=>(
          <div key={l} style={{background:"rgba(0,0,0,0.3)",borderRadius:"6px",padding:"12px"}}>
            <div className="px" style={{fontSize:"7px",color:"#5a6a7a",marginBottom:"6px"}}>{l}</div>
            <div className="px" style={{fontSize:"13px",color:c}}>{v}</div>
          </div>
        ))}
      </div>
    </div>
    <div style={{fontSize:"14px",color:"#8899aa",lineHeight:1.95,marginBottom:"30px",maxWidth:"460px",margin:"0 auto 30px"}}>
      You've seen how I think, allocate budget, handle pressure, and read data.<br/>That's not theory — that's how I work every day.
    </div>
    <div style={{display:"flex",gap:"12px",justifyContent:"center",flexWrap:"wrap"}}>
      <a href={`mailto:${config.email}`} className="btn btn-neon" style={{padding:"14px 28px",borderRadius:"6px",textDecoration:"none",display:"inline-block"}}>✉ LET'S TALK</a>
      <a href="https://github.com/tahzibc/Portfolio/blob/main/Tahzib%20Chowdhury%20-%20Resume.pdf?raw=true" className="btn btn-outline" style={{padding:"14px 28px",borderRadius:"6px",textDecoration:"none",display:"inline-block"}}>📄 MY RESUME</a>
      <a href="#portfolio" className="btn btn-ghost" style={{padding:"14px 28px",borderRadius:"6px",textDecoration:"none",display:"inline-block"}}>📁 FULL PORTFOLIO ↓</a>
    </div>
  </div>
);

// ============================================================
// RECRUITER MODE
// ============================================================
const RecruiterMode = ({ config }) => (
  <div style={{padding:"28px 32px",animation:"fadeUp 0.4s ease"}}>
    <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"20px"}}>
      <div style={{width:"8px",height:"8px",borderRadius:"50%",background:"#b46ef5",boxShadow:"0 0 10px #b46ef5"}}/>
      <div className="px" style={{fontSize:"8px",color:"#b46ef5",letterSpacing:"2px"}}>RECRUITER MODE — ACTIVE</div>
    </div>
    <div style={{fontSize:"13px",color:"#6b7a8d",marginBottom:"22px",lineHeight:1.85}}>Short on time? Everything you need — no game required.</div>
    <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
      {[
        {icon:"📄",label:"View Resume",              href:"https://github.com/tahzibc/Portfolio/blob/main/Tahzib%20Chowdhury%20-%20Resume.pdf?raw=true",     accent:"#9CFF3B"},
        {icon:"🌐",label:"Portfolio: tahzibc.com",   href:config.portfolioUrl,  accent:"#00e5ff"},
        {icon:"✉️", label:`Email: ${config.email}`,  href:`mailto:${config.email}`,accent:"#b46ef5"},
        {icon:"🔗",label:"LinkedIn: tahzibchowdhury",href:config.linkedin,      accent:"#0a97d9"},
        {icon:"📞",label:config.phone,               href:`tel:${config.phone}`,accent:"#ffd700"},
        {icon:"❓",label:"Why Hire Me? ↓",           href:"#why",               accent:"#ff6b9d"},
      ].map(item=>(
        <a key={item.label} href={item.href} className="rec-link" style={{color:item.accent,borderColor:`${item.accent}22`}}>
          <span style={{fontSize:"18px"}}>{item.icon}</span>
          <span style={{flex:1}}>{item.label}</span>
          <span style={{opacity:0.4,fontSize:"12px"}}>→</span>
        </a>
      ))}
    </div>
    <div style={{marginTop:"18px",borderTop:"1px solid rgba(255,255,255,0.06)",paddingTop:"18px"}}>
      <div className="px" style={{fontSize:"7px",color:"#3a4858",letterSpacing:"1px",marginBottom:"10px"}}>IN 10 WORDS</div>
      <div style={{fontSize:"13px",color:"#8899aa",lineHeight:1.85}}>{config.tagline}</div>
    </div>
  </div>
);

// ============================================================
// RIGHT SIDEBAR
// ============================================================
const RightSidebar = ({ xp, maxXP, playerLevel, skills, achievements, config }) => {
  const pct=Math.min(100,(xp/maxXP)*100);
  return (
    <div className="sidebar-r" style={{width:"255px",flexShrink:0,display:"flex",flexDirection:"column",gap:"12px"}}>
      <div className="card-neon" style={{padding:"16px"}}>
        <div className="px" style={{fontSize:"7px",color:"#5a6a7a",letterSpacing:"2px",marginBottom:"12px"}}>PLAYER PROFILE</div>
        <div style={{display:"flex",gap:"12px",alignItems:"flex-start",marginBottom:"14px"}}>
          <div style={{width:"54px",height:"54px",borderRadius:"4px",background:"rgba(156,255,59,0.08)",border:"2px solid rgba(156,255,59,0.28)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"26px",flexShrink:0}}>🧑‍💻</div>
          <div>
            <div className="px neon" style={{fontSize:"9px",marginBottom:"4px"}}>{config.playerName}</div>
            <div style={{fontSize:"10px",color:"#5a6a7a",lineHeight:1.75}}>{config.role}<br/>Toronto, ON</div>
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:"6px"}}>
          <span className="px" style={{fontSize:"8px",color:"#b46ef5"}}>LVL {playerLevel}</span>
          <span style={{fontSize:"10px",color:"#5a6a7a"}}>{xp} / {maxXP} XP</span>
        </div>
        <div style={{background:"#0c1118",height:"8px",borderRadius:"4px",overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#9CFF3B,#b8ff5a)",borderRadius:"4px",boxShadow:"0 0 10px rgba(156,255,59,0.4)",transition:"width 0.9s ease"}}/>
        </div>
      </div>

      <div className="card" style={{padding:"16px"}}>
        <div className="px" style={{fontSize:"7px",color:"#5a6a7a",letterSpacing:"2px",marginBottom:"10px"}}>SKILLS UNLOCKED</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:"6px"}}>
          {ALL_SKILLS.map(s=><span key={s} className={`chip ${skills.includes(s)?"on":""}`}>{s}</span>)}
        </div>
      </div>

      <div className="card" style={{padding:"16px"}}>
        <div className="px" style={{fontSize:"7px",color:"#5a6a7a",letterSpacing:"2px",marginBottom:"12px"}}>ACHIEVEMENTS</div>
        <div style={{display:"flex",flexDirection:"column",gap:"8px"}}>
          {achievements.length===0
            ?<div style={{fontSize:"11px",color:"#2a3848",textAlign:"center",padding:"10px 0"}}>Complete a level to unlock</div>
            :achievements.map((a,i)=>(
              <div key={i} className="slide-in" style={{display:"flex",alignItems:"center",gap:"10px",padding:"8px 10px",background:`${a.color}0d`,border:`1px solid ${a.color}33`,borderRadius:"5px",animation:`badgePop 0.55s cubic-bezier(0.34,1.56,0.64,1) ${i*0.1}s both`}}>
                <span style={{fontSize:"18px"}}>{a.icon}</span>
                <span className="px" style={{fontSize:"7px",color:a.color,letterSpacing:"1px"}}>{a.id}</span>
              </div>
            ))
          }
        </div>
      </div>

      <div className="card" style={{padding:"16px"}}>
        <span style={{fontSize:"22px",color:"rgba(156,255,59,0.45)",fontFamily:"Georgia,serif",lineHeight:1}}>"</span>
        <div style={{fontSize:"11px",color:"#5a6a7a",lineHeight:1.9,marginTop:"-4px"}}>Marketing is not about posting more. It's about solving the right problems for the right people with the right strategy.</div>
      </div>

      <div className="card-neon" style={{padding:"16px",position:"relative",overflow:"hidden"}}>
        {[["top","left"],["bottom","right"]].map(([v,h])=>(
          <div key={`${v}${h}`} style={{position:"absolute",[v]:"8px",[h]:"8px",width:"12px",height:"12px",
            borderTop:v==="top"?"2px solid #9CFF3B":"none",borderBottom:v==="bottom"?"2px solid #9CFF3B":"none",
            borderLeft:h==="left"?"2px solid #9CFF3B":"none",borderRight:h==="right"?"2px solid #9CFF3B":"none"}}/>
        ))}
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <span style={{fontSize:"18px"}}>⭐</span>
          <div className="px" style={{fontSize:"7px",color:"#ffd700",lineHeight:1.8}}>COMPLETE THE CHALLENGE TO UNLOCK MY PORTFOLIO</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// DIVIDER
// ============================================================
const Divider = ({ label }) => (
  <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
    <div style={{flex:1,height:"1px",background:"rgba(255,255,255,0.06)"}}/>
    <div className="px" style={{fontSize:"9px",color:"#5a6a7a",letterSpacing:"2px",whiteSpace:"nowrap"}}>{label}</div>
    <div style={{flex:1,height:"1px",background:"rgba(255,255,255,0.06)"}}/>
  </div>
);

// ============================================================
// EXPERIENCE CARDS (below dashboard)
// ============================================================
const ExperienceCards = () => (
  <div style={{padding:"52px 0 10px"}}>
    <div className="px" style={{fontSize:"8px",color:"#9CFF3B",letterSpacing:"3px",textAlign:"center",marginBottom:"26px"}}>// WHAT YOU'LL EXPERIENCE //</div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:"12px"}}>
      {[["🎮","PLAY","Interactive challenges based on real marketing scenarios."],["💡","THINK","Make decisions and see the impact of your choices."],["📈","LEARN","Understand my approach to solving marketing problems."],["🤝","CONNECT","Let's create measurable impact together."]].map(([ic,t,tx])=>(
        <div key={t} className="card hover-lift" style={{padding:"20px",cursor:"default"}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(156,255,59,0.28)"}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.06)"}}>
          <div style={{fontSize:"26px",marginBottom:"10px"}}>{ic}</div>
          <div className="px neon" style={{fontSize:"9px",marginBottom:"8px"}}>{t}</div>
          <div style={{fontSize:"12px",color:"#5a6a7a",lineHeight:1.8}}>{tx}</div>
        </div>
      ))}
    </div>
  </div>
);

// ============================================================
// WHY HIRE ME
// ============================================================
const WhyHireMe = () => (
  <section id="why" style={{padding:"56px 0 20px"}}>
    <Divider label="WHY HIRE ME?"/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:"14px",marginTop:"28px"}}>
      {[
        {ic:"🔍",t:"I think before I spend",      tx:"I diagnose the problem before choosing a tactic, so budget is not wasted.",c:"#9CFF3B"},
        {ic:"🎨",t:"I connect creativity with data",tx:"I use creative ideas, but I measure whether they actually work.",c:"#b46ef5"},
        {ic:"🎯",t:"I understand audiences",       tx:"I don't market to everyone. I focus on who is most likely to care, click, and convert.",c:"#00e5ff"},
        {ic:"💬",t:"I communicate clearly",        tx:"I turn messy marketing problems into clear actions, simple stories, and useful results.",c:"#ffd700"},
      ].map((r,i)=>(
        <div key={i} className="card hover-lift" style={{padding:"22px",border:`1px solid ${r.c}18`,position:"relative",overflow:"hidden",cursor:"default"}}>
          <div style={{position:"absolute",top:0,left:0,width:"3px",height:"100%",background:r.c,opacity:0.55}}/>
          <div style={{marginLeft:"12px"}}>
            <div style={{fontSize:"22px",marginBottom:"10px"}}>{r.ic}</div>
            <div className="px" style={{fontSize:"8px",color:r.c,marginBottom:"9px",lineHeight:1.6}}>{r.t}</div>
            <div style={{fontSize:"12px",color:"#5a6a7a",lineHeight:1.85}}>{r.tx}</div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

// ============================================================
// PORTFOLIO SECTION — full, with real Tahzib data
// ============================================================
const PortfolioSection = ({ config }) => (
  <section id="portfolio" style={{padding:"60px 0 30px"}}>
    <Divider label="FULL PORTFOLIO"/>

    {/* About */}
    <div className="card-neon" style={{padding:"32px",marginTop:"28px",marginBottom:"24px",display:"flex",gap:"28px",flexWrap:"wrap",alignItems:"center"}}>
      <div style={{fontSize:"56px"}}>🧑‍💻</div>
      <div style={{flex:1,minWidth:"200px"}}>
        <div className="px neon" style={{fontSize:"12px",marginBottom:"6px"}}>{config.name.toUpperCase()}</div>
        <div className="px" style={{fontSize:"9px",color:"#6b7a8d",marginBottom:"4px",letterSpacing:"1px"}}>{config.role}</div>
        <div style={{fontSize:"11px",color:"#5a6a7a",marginBottom:"16px"}}>📍 {config.location} · GPA 3.6 · Seneca Polytechnic</div>
        <div style={{fontSize:"14px",color:"#8899aa",lineHeight:1.95,maxWidth:"520px"}}>{config.tagline}</div>
        <div style={{display:"flex",gap:"10px",marginTop:"20px",flexWrap:"wrap"}}>
          <a href={`mailto:${config.email}`} className="btn btn-neon" style={{padding:"11px 22px",borderRadius:"4px",textDecoration:"none",display:"inline-block",fontSize:"10px"}}>✉ CONTACT</a>
          <a href="https://github.com/tahzibc/Portfolio/blob/main/Tahzib%20Chowdhury%20-%20Resume.pdf?raw=true"        className="btn btn-outline" style={{padding:"11px 22px",borderRadius:"4px",textDecoration:"none",display:"inline-block"}}>📄 RESUME</a>
          <a href={config.linkedin}          className="btn btn-ghost"   style={{padding:"11px 22px",borderRadius:"4px",textDecoration:"none",display:"inline-block"}}>🔗 LINKEDIN</a>
          <a href={config.portfolioUrl}      className="btn btn-ghost"   style={{padding:"11px 22px",borderRadius:"4px",textDecoration:"none",display:"inline-block"}}>🌐 WEBSITE</a>
        </div>
      </div>
    </div>

    {/* Work Experience */}
    <div style={{marginBottom:"28px"}}>
      <Divider label="// WORK EXPERIENCE"/>
      <div style={{marginTop:"20px"}}>
        {EXPERIENCE.map((exp,i)=>(
          <div key={i} className="exp-card card" style={{borderLeftColor:exp.color,background:"var(--card)"}}>
            <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"6px",marginBottom:"6px"}}>
              <div>
                <div style={{fontSize:"13px",fontWeight:"700",color:"#dce8f0"}}>{exp.role}</div>
                <div style={{fontSize:"11px",color:exp.color,marginTop:"2px"}}>{exp.company}</div>
              </div>
              <div style={{fontSize:"10px",color:"#5a6a7a",whiteSpace:"nowrap",padding:"3px 10px",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"4px",alignSelf:"flex-start"}}>
                {exp.period}
              </div>
            </div>
            <ul style={{paddingLeft:"16px",marginTop:"10px"}}>
              {exp.bullets.map((b,j)=>(
                <li key={j} style={{fontSize:"12px",color:"#6b7a8d",lineHeight:1.85,marginBottom:"4px"}}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    {/* Volunteering */}
    <div style={{marginBottom:"28px"}}>
      <Divider label="// VOLUNTEERING"/>
      <div className="exp-card card" style={{borderLeftColor:"#ff6b9d",background:"var(--card)",marginTop:"20px"}}>
        <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"6px",marginBottom:"6px"}}>
          <div>
            <div style={{fontSize:"13px",fontWeight:"700",color:"#dce8f0"}}>Vice-President</div>
            <div style={{fontSize:"11px",color:"#ff6b9d",marginTop:"2px"}}>Seneca Photography Club</div>
          </div>
          <div style={{fontSize:"10px",color:"#5a6a7a",padding:"3px 10px",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"4px",alignSelf:"flex-start"}}>May 2024 – May 2025</div>
        </div>
        <ul style={{paddingLeft:"16px",marginTop:"10px"}}>
          {["Revitalized the club by leading initiatives that engaged 600+ members and increased overall participation.",
            "Organized photowalks, exhibitions, and contests drawing 200+ participants, raising club visibility.",
            "Partnered with student groups to drive engagement growth and strengthen leadership skills.",
          ].map((b,j)=>(
            <li key={j} style={{fontSize:"12px",color:"#6b7a8d",lineHeight:1.85,marginBottom:"4px"}}>{b}</li>
          ))}
        </ul>
      </div>
    </div>

    {/* Case Studies placeholder */}
    <div style={{marginBottom:"28px"}}>
      <Divider label="// CASE STUDIES — COMING SOON"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"14px",marginTop:"20px"}}>
        {[
          {n:"01",t:"Bruvanz Café Social Media Growth",      prob:"Inconsistent content with low engagement.",          act:"Built a content calendar, created branded posts, and tracked performance monthly.",       res:"~10 posts/month, consistent brand voice.",c:"#9CFF3B",tag:"Social Media"},
          {n:"02",t:"Digital Ad Campaign — Bruvanz",         prob:"Low customer foot traffic during off-peak hours.",   act:"Planned and executed targeted Facebook & Instagram ad campaigns.",                        res:"Increased visibility and customer engagement.",c:"#00e5ff",tag:"Paid Ads"},
          {n:"03",t:"Clinic Marketing — OSTEO",              prob:"Limited patient outreach and online presence.",     act:"Designed promotional posters and managed ad postings across platforms.",                  res:"Improved patient outreach and brand awareness.",c:"#b46ef5",tag:"Marketing"},
        ].map(s=>(
          <div key={s.n} className="card hover-lift" style={{padding:"22px",border:`1px solid ${s.c}18`,cursor:"default"}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=`${s.c}44`}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=`${s.c}18`}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:"12px"}}>
              <div className="px" style={{fontSize:"8px",color:s.c}}>CASE STUDY {s.n}</div>
              <span style={{fontSize:"9px",padding:"2px 8px",border:`1px solid ${s.c}44`,borderRadius:"3px",color:s.c}}>{s.tag}</span>
            </div>
            <div style={{fontSize:"14px",fontWeight:"700",color:"#c0d0e0",marginBottom:"14px"}}>{s.t}</div>
            {[["Problem",s.prob,"#ff6b9d"],["Action",s.act,"#6b7a8d"],["Result",s.res,s.c]].map(([l,v,c])=>(
              <div key={l} style={{marginBottom:"8px"}}>
                <span style={{fontSize:"9px",color:c,fontWeight:"700"}}>{l}: </span>
                <span style={{fontSize:"11px",color:l==="Result"?s.c:"#5a6a7a"}}>{v}</span>
              </div>
            ))}
            <div style={{marginTop:"12px",padding:"7px 10px",background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:"4px",fontSize:"10px",color:"#5a6a7a"}}>
              ✏️ Full case study coming soon
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Certifications */}
    <div style={{marginBottom:"28px"}}>
      <Divider label="// CERTIFICATIONS"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:"10px",marginTop:"20px"}}>
        {CERTS.map((c,i)=>(
          <div key={i} className="card hover-lift" style={{padding:"16px",display:"flex",alignItems:"center",gap:"12px",border:`1px solid ${c.color}18`}}>
            <span style={{fontSize:"20px"}}>{c.icon}</span>
            <span style={{fontSize:"11px",color:"#8899aa",lineHeight:1.6}}>{c.name}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Real Tools */}
    <div className="card" style={{padding:"22px"}}>
      <div className="px" style={{fontSize:"8px",color:"#5a6a7a",letterSpacing:"2px",marginBottom:"14px"}}>TOOLS & PLATFORMS</div>
      <div style={{display:"flex",flexWrap:"wrap",gap:"8px"}}>
        {TOOLS.map(t=>(
          <span key={t} style={{fontSize:"11px",padding:"5px 12px",border:"1px solid rgba(255,255,255,0.09)",borderRadius:"4px",color:"#6b7a8d",transition:"all 0.2s",cursor:"default"}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(156,255,59,0.35)";e.currentTarget.style.color="#9CFF3B"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.09)";e.currentTarget.style.color="#6b7a8d"}}
          >{t}</span>
        ))}
      </div>
    </div>
  </section>
);

// ============================================================
// FINAL CTA
// ============================================================
const FinalCTA = ({ config }) => (
  <section style={{padding:"60px 0 50px"}}>
    <div className="card-neon" style={{padding:"54px 32px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      {[["top","left"],["top","right"],["bottom","left"],["bottom","right"]].map(([v,h])=>(
        <div key={`${v}${h}`} style={{position:"absolute",[v]:"12px",[h]:"12px",width:"16px",height:"16px",
          borderTop:v==="top"?"2px solid #9CFF3B":"none",borderBottom:v==="bottom"?"2px solid #9CFF3B":"none",
          borderLeft:h==="left"?"2px solid #9CFF3B":"none",borderRight:h==="right"?"2px solid #9CFF3B":"none"}}/>
      ))}
      <div className="px" style={{fontSize:"8px",color:"#5a6a7a",letterSpacing:"2px",marginBottom:"22px"}}>// FINAL TRANSMISSION //</div>
      <h2 className="px" style={{fontSize:"clamp(13px,2.5vw,20px)",color:"#fff",lineHeight:1.65,marginBottom:"16px"}}>Ready for the next campaign?</h2>
      <p style={{fontSize:"14px",color:"#7a8a9a",maxWidth:"480px",margin:"0 auto 36px",lineHeight:1.95}}>
        You've seen how I approach marketing problems. Now let's talk about how I can help your team grow.
      </p>
      <div style={{display:"flex",gap:"12px",justifyContent:"center",flexWrap:"wrap"}}>
        <a href={`mailto:${config.email}`} className="btn btn-neon"   style={{padding:"15px 30px",borderRadius:"6px",textDecoration:"none",display:"inline-block"}}>✉ EMAIL ME</a>
        <a href="https://github.com/tahzibc/Portfolio/blob/main/Tahzib%20Chowdhury%20-%20Resume.pdf?raw=true"         className="btn btn-outline" style={{padding:"15px 30px",borderRadius:"6px",textDecoration:"none",display:"inline-block"}}>📄 VIEW RESUME</a>
        <a href={config.linkedin}          className="btn btn-ghost"   style={{padding:"15px 30px",borderRadius:"6px",textDecoration:"none",display:"inline-block"}}>🔗 LINKEDIN</a>
        <a href={config.portfolioUrl}      className="btn btn-ghost"   style={{padding:"15px 30px",borderRadius:"6px",textDecoration:"none",display:"inline-block"}}>🌐 TAHZIBC.COM</a>
      </div>
    </div>
  </section>
);

// ============================================================
// APP
// ============================================================
export default function App() {
  const [booted,         setBooted]         = useState(false);
  const [recruiter,      setRecruiter]      = useState(false);
  const [gameStarted,    setGameStarted]    = useState(false);
  const [currentLevelIdx,setCurrentLevelIdx]= useState(0);
  const [showFinal,      setShowFinal]      = useState(false);
  const [answered,       setAnswered]       = useState(false);
  const [selected,       setSelected]       = useState(null);
  const [isCorrect,      setIsCorrect]      = useState(false);
  const [xp,             setXP]             = useState(0);
  const [skills,         setSkills]         = useState([]);
  const [achievements,   setAchievements]   = useState([]);
  const [completedIds,   setCompletedIds]   = useState([]);

  const MAX_XP      = 500;
  const level       = LEVELS[currentLevelIdx];
  const progress    = Math.round((completedIds.length / 6) * 100);
  const playerLevel = Math.max(1, completedIds.length + 1);
  const activeId    = gameStarted && !showFinal ? level.id : 0;

  const handleAnswer = useCallback((id) => {
    if (answered) return;
    setSelected(id);
    setAnswered(true);
    const correct = id === level.correct;
    setIsCorrect(correct);
    if (correct) {
      setXP(prev => prev + level.xp);
      setSkills(prev => [...new Set([...prev, level.skill])]);
      setAchievements(prev =>
        prev.find(a=>a.id===level.achievement) ? prev :
        [...prev, { id:level.achievement, icon:level.achievementIcon, color:level.achievementColor }]
      );
      setCompletedIds(prev => [...new Set([...prev, level.id])]);
    }
  }, [answered, level]);

  const handleNext = useCallback(() => {
    if (currentLevelIdx >= LEVELS.length - 1) {
      setShowFinal(true);
      setCompletedIds(prev => [...new Set([...prev, 6])]);
    } else {
      setCurrentLevelIdx(prev => prev + 1);
      setAnswered(false);
      setSelected(null);
      setIsCorrect(false);
    }
  }, [currentLevelIdx]);

  return (
    <div>
      <GlobalStyles/>
      <CursorSparkle/>
      {!booted && <BootScreen onDone={()=>setBooted(true)}/>}
      <div style={{opacity:booted?1:0,transition:"opacity 0.6s ease"}}>
        <Navbar recruiter={recruiter} onToggleRecruiter={()=>setRecruiter(v=>!v)}/>
        <div style={{maxWidth:"1380px",margin:"0 auto",padding:"16px"}}>

          {/* 3-column game dashboard */}
          <div className="layout" style={{display:"flex",gap:"14px",alignItems:"flex-start"}}>
            <MissionSidebar activeId={activeId} completedIds={completedIds} progress={progress}/>
            <div className="main-panel card-neon" style={{flex:1,borderRadius:"10px",overflow:"hidden",minWidth:0}}>
              {recruiter
                ? <RecruiterMode config={CONFIG}/>
                : !gameStarted
                  ? <HeroPanel onStart={()=>setGameStarted(true)}/>
                  : showFinal
                    ? <FinalLevelPanel score={xp} config={CONFIG}/>
                    : <ChallengePanel
                        level={level}
                        onAnswer={handleAnswer}
                        answered={answered}
                        selected={selected}
                        isCorrect={isCorrect}
                        onNext={handleNext}
                        isLast={currentLevelIdx===LEVELS.length-1}
                      />
              }
            </div>
            <RightSidebar xp={xp} maxXP={MAX_XP} playerLevel={playerLevel} skills={skills} achievements={achievements} config={CONFIG}/>
          </div>

          {/* Below dashboard */}
          <ExperienceCards/>
          <WhyHireMe/>
          <PortfolioSection config={CONFIG}/>
          <FinalCTA config={CONFIG}/>

          <footer style={{borderTop:"1px solid rgba(255,255,255,0.05)",padding:"22px 0",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"10px"}}>
            <span className="px" style={{fontSize:"7px",color:"#2a3848"}}>&gt;_ TAHZIB_C · Marketing Coordinator · Toronto, ON</span>
            <span style={{fontSize:"11px",color:"#2a3848"}}>{CONFIG.tagline}</span>
            <span style={{fontSize:"11px",color:"#2a3848"}}>tahzibc.com</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
