import { useState, useEffect, useRef } from "react";
import LiveStats from "./LiveStats";

// ─── YOUR DATA ──────────────────────────────────────────────────────────────
const ME = {
  name: "Anindita Dutta",
  roles: ["Software Engineer", "AI/ML Enthusiast", "Full Stack Developer", "Problem Solver"],
  tagline: "I build intelligent full-stack apps and AI-powered systems that make an impact.",
  summary: "Computer science undergraduate specialising in Python, Java, full-stack development, NLP, deep learning, and LLM fine-tuning. Currently exploring the intersection of AI and real-world software engineering.",
  location: "West Bengal, India",
  email: "anindita.dutta2005@gmail.com",
  education: {
    institute: "Dr. B. C. Roy Engineering College",
    degree: "B.Tech — Computer Science & Engineering",
    period: "Aug 2023 – Present",
    cgpa: "8.67 / 10",
  },
  experience: [
    { role: "Python Developer Intern", company: "Infosys Springboard", period: "Feb 2026 – Apr 2026", color: "#6C63FF",
      points: ["Built REST APIs for a maritime analytics platform — vessel tracking & port congestion.", "Designed data models for vessels, ports, voyages and event processing.", "Coordinated full-stack integration with frontend and DB teams."] },
    { role: "AI / ML Trainee", company: "CTTC Bhubaneswar", period: "Jan 2026 – Feb 2026", color: "#FF6584",
      points: ["Hands-on training in ML, deep learning and computer vision.", "Developed and evaluated models using TensorFlow and OpenCV."] },
  ],
  projects: [
    { name: "HealthMate AI", cat: "AI/ML", color: "#6C63FF", tags: ["FastAPI","React","MongoDB","RAG","Fine-tuned LLM"],
      desc: "Fine-tuned TinyLlama-1.1B on 10K medical Q&A with LoRA. Full-stack AI health assistant deployed to Hugging Face Hub.", github: "https://github.com/anindita-19" },
    { name: "Real-Time Emotion Detection", cat: "AI/ML", color: "#FF6584", tags: ["Python","CNN","Deep Learning","OpenCV"],
      desc: "Facial emotion recognition with CNNs on 16K+ images. 61% validation accuracy with live webcam inference.", github: "https://github.com/anindita-19" },
    { name: "MarineAxis", cat: "Full Stack", color: "#43C6AC", tags: ["React","Django","SQLite","REST APIs"],
      desc: "Maritime platform — live vessel tracking, cargo classification, port congestion analytics and safety overlays.", github: "https://github.com/anindita-19" },
    { name: "Airline Management System", cat: "Full Stack", color: "#F7971E", tags: ["Spring Boot","MySQL","REST APIs","HTML","CSS"],
      desc: "Full-stack airline management with RESTful services for flight, booking and passenger operations.", github: "https://github.com/anindita-19" },
  ],
  skills: [
    { cat: "Languages", color: "#6C63FF", items: ["Python","C","C++","Java","JavaScript"] },
    { cat: "AI / ML", color: "#FF6584", items: ["Machine Learning","Deep Learning","NLP","Transformers","LLMs","OpenCV","RAG","Hugging Face","LoRA Fine-tuning"] },
    { cat: "Frameworks", color: "#43C6AC", items: ["React","Django","FastAPI","Spring Boot","REST APIs"] },
    { cat: "Databases", color: "#F7971E", items: ["MySQL","MongoDB","SQLite"] },
    { cat: "Tools", color: "#A29BFE", items: ["Git","GitHub","Postman","VS Code","Jupyter","Google Colab","TensorFlow"] },
  ],
  process: [
    { n: "01", title: "Research", desc: "Understanding the problem space, user needs, and technical requirements before writing a single line of code." },
    { n: "02", title: "Design", desc: "Architecting clean, scalable systems — from data models and API contracts to UI flows." },
    { n: "03", title: "Build", desc: "Writing production-quality code with robust backends, responsive frontends, and trained ML models." },
    { n: "04", title: "Ship", desc: "Deploying, monitoring and iterating — because software is never truly done." },
  ],
  certs: [
    { name: "Oracle Cloud Infrastructure 2025 — AI Foundations Associate", issuer: "Oracle", color: "#F7971E" },
    { name: "Python Foundation Certification", issuer: "Infosys Springboard", color: "#6C63FF" },
  ],
  softSkills: [
    { cat: "Communication", color: "#6C63FF", items: ["Technical Writing", "Presentation", "Active Listening", "Documentation"] },
    { cat: "Teamwork", color: "#FF6584", items: ["Collaboration", "Pair Programming", "Code Review", "Knowledge Sharing"] },
    { cat: "Problem Solving", color: "#43C6AC", items: ["Analytical Thinking", "Debugging", "Research", "Creative Solutions"] },
    { cat: "Work Ethic", color: "#F7971E", items: ["Self-Motivated", "Deadline-Driven", "Attention to Detail", "Continuous Learning"] },
  ],
  profiles: {
    github: "anindita-19", linkedin: "aninditadutta13",
    leetcode: "anindita_dutta", gfg: "aninditadvn6j",
    hackerrank: "anindita_dutta22", huggingface: "", email: "anindita.dutta2005@gmail.com",
  },
};

// ─── HOOKS ──────────────────────────────────────────────────────────────────
function useTyping(words) {
  const [text, setText] = useState("");
  const [wi, setWi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[wi % words.length];
    const t = setTimeout(() => {
      if (!del) {
        if (text.length < word.length) setText(word.slice(0, text.length + 1));
        else setTimeout(() => setDel(true), 1600);
      } else {
        if (text.length > 0) setText(text.slice(0, -1));
        else { setDel(false); setWi(i => (i + 1) % words.length); }
      }
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  });
  return text;
}

function useFade(threshold = 0.08) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  return [ref, vis];
}

function useGitHub(username) {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  useEffect(() => {
    if (!username) return;
    Promise.all([
      fetch(`https://api.github.com/users/${username}`).then(r => r.json()),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`).then(r => r.json()),
    ]).then(([u, r]) => { setUser(u); setRepos(Array.isArray(r) ? r : []); }).catch(() => {});
  }, [username]);
  return { user, repos };
}

// ─── THEME ──────────────────────────────────────────────────────────────────
const T = {
  light: {
    bg: "#FAFAFA", bg2: "#FFFFFF", bg3: "rgba(0,0,0,0.04)",
    text: "#111827", textMuted: "#6B7280", textFaint: "#9CA3AF",
    border: "#E5E7EB", accent: "#6C63FF",
    navBg: "rgba(255,255,255,0.95)", dark: false,
  },
  dark: {
    bg: "#0D0D14", bg2: "#141420", bg3: "rgba(255,255,255,0.05)",
    text: "#F1F5F9", textMuted: "#94A3B8", textFaint: "#475569",
    border: "rgba(255,255,255,0.08)", accent: "#6C63FF",
    navBg: "rgba(13,13,20,0.95)", dark: true,
  },
};

const LANG = { JavaScript:"#F7DF1E", Python:"#3572A5", Java:"#B07219", TypeScript:"#2B7489", HTML:"#E34C26", CSS:"#563D7C", C:"#555", "C++":"#F34B7D", "Jupyter Notebook":"#DA5B0B" };

// ─── HELPERS ────────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0 }) {
  const [ref, vis] = useFade();
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(32px)", transition: `opacity 0.65s ${delay}s ease, transform 0.65s ${delay}s ease` }}>
      {children}
    </div>
  );
}

function Tag({ children, color = "#6C63FF" }) {
  return <span style={{ background: color + "18", color, border: `1px solid ${color}30`, borderRadius: 5, fontSize: 11, fontWeight: 700, padding: "3px 9px", display: "inline-block" }}>{children}</span>;
}

function SectionLabel({ children, t }) {
  return <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: t.accent, marginBottom: 10 }}>{children}</p>;
}

function Divider({ t }) {
  return <div style={{ height: 1, background: t.border, margin: "0 0 0 0" }} />;
}

// ══════════════════════════════════════════════════════════════════════════════
// APP
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [isDark, setIsDark] = useState(false);
  const t = isDark ? T.dark : T.light;
  const [profiles] = useState(ME.profiles);
  const [photo, setPhoto] = useState(null);
  const [active, setActive] = useState("home");
  const [projFilter, setProjFilter] = useState("All");
  const [scroll, setScroll] = useState(0);
  const typed = useTyping(ME.roles);
  const { user: ghUser, repos: ghRepos } = useGitHub(profiles.github);

  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      setScroll((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const ids = ["home","about","process","projects","experience","github","profiles","contact"];
    const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { threshold: 0.25 });
    ids.forEach(id => { const el = document.getElementById(id); if (el) ob.observe(el); });
    return () => ob.disconnect();
  }, []);

  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const cats = ["All", ...new Set(ME.projects.map(p => p.cat))];
  const filtered = projFilter === "All" ? ME.projects : ME.projects.filter(p => p.cat === projFilter);

  const NAV = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "process", label: "Process" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "github", label: "GitHub" },
    { id: "profiles", label: "Profiles" },
    { id: "contact", label: "Contact" },
  ];

  const css = `
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; overflow-x: hidden; scroll-behavior: smooth; }
    h1,h2,h3,h4,h5,h6,p { margin: 0; }
    a { text-decoration: none; }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
    @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
    @keyframes spin { to { transform: rotate(360deg) } }
    @keyframes morph { 0%,100%{border-radius:42% 56% 72% 28% / 42% 42% 56% 48%} 33%{border-radius:70% 30% 46% 54% / 30% 29% 71% 70%} 66%{border-radius:42% 58% 32% 68% / 55% 68% 32% 45%} }
    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #6C63FF55; border-radius: 3px; }
    input, textarea { outline: none; font-family: inherit; }
    input:focus, textarea:focus { border-color: #6C63FF !important; box-shadow: 0 0 0 3px rgba(108,99,255,0.12) !important; }
  `;

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: t.bg, color: t.text, minHeight: "100vh", transition: "background 0.3s, color 0.3s" }}>
      <style>{css}</style>

      {/* ── scroll progress ── */}
      <div style={{ position: "fixed", top: 0, left: 0, height: 3, width: `${scroll}%`, background: "linear-gradient(90deg,#6C63FF,#FF6584,#43C6AC)", zIndex: 9999, transition: "width 0.1s" }} />

      {/* ══ TOP NAV ══ */}
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: t.navBg, backdropFilter: "blur(20px)", borderBottom: `1px solid ${t.border}`, height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 clamp(20px,5vw,60px)" }}>
        {/* logo */}
        <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.02em" }}>
          <span style={{ color: t.accent }}>A</span>
          <span style={{ color: t.text }}>nindita</span>
        </div>
        {/* links */}
        <nav style={{ display: "flex", alignItems: "center", gap: 2 }}>
          {NAV.map(({ id, label }) => (
            <button key={id} onClick={() => go(id)} style={{
              background: active === id ? t.accent + "15" : "transparent",
              color: active === id ? t.accent : t.textMuted,
              border: "none", borderRadius: 8,
              padding: "6px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
              display: window.innerWidth < 768 ? "none" : "block",
            }}>{label}</button>
          ))}
          {/* dark/light */}
          <button onClick={() => setIsDark(d => !d)} style={{ background: t.bg3, border: `1px solid ${t.border}`, borderRadius: 8, padding: "6px 10px", fontSize: 16, cursor: "pointer", marginLeft: 6, transition: "all 0.2s" }} title="Toggle theme">
            {isDark ? "☀️" : "🌙"}
          </button>

        </nav>
      </header>

      {/* ══ HERO ══ */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "80px clamp(24px,6vw,80px) 60px", paddingTop: 124, position: "relative", overflow: "hidden" }}>
        {/* bg decoration */}
        <div style={{ position: "absolute", top: "10%", right: "5%", width: "clamp(280px,38vw,480px)", height: "clamp(280px,38vw,480px)", borderRadius: "50%", background: `radial-gradient(circle, ${isDark ? "rgba(108,99,255,0.15)" : "rgba(108,99,255,0.08)"} 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "15%", left: "8%", width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${isDark ? "rgba(255,101,132,0.08)" : "rgba(255,101,132,0.05)"} 0%, transparent 70%)`, pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", display: "flex", alignItems: "center", gap: "clamp(32px,6vw,80px)", flexWrap: "wrap", justifyContent: "space-between" }}>

          {/* LEFT */}
          <div style={{ flex: "1 1 360px", minWidth: 0, animation: "fadeUp 0.7s ease forwards" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: t.accent + "12", border: `1px solid ${t.accent}25`, borderRadius: 20, padding: "6px 14px", marginBottom: 24 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 6px #22C55E" }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: t.accent }}>Open to Opportunities</span>
            </div>

            <h1 style={{ fontSize: "clamp(38px,6vw,68px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.025em", marginBottom: 16, color: t.text }}>
              Hello, I'm<br />
              <span style={{ background: "linear-gradient(135deg,#6C63FF,#FF6584)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Anindita Dutta
              </span>
            </h1>

            <div style={{ display: "flex", alignItems: "center", gap: 6, height: 34, marginBottom: 22 }}>
              <span style={{ fontSize: "clamp(16px,2.2vw,22px)", fontWeight: 600, color: t.accent }}>{typed}</span>
              <span style={{ width: 2, height: "1.15em", background: t.accent, animation: "blink 0.9s step-end infinite", flexShrink: 0 }} />
            </div>

            <p style={{ fontSize: 15, lineHeight: 1.8, color: t.textMuted, maxWidth: 500, marginBottom: 36 }}>{ME.tagline}</p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 48 }}>
              <button onClick={() => go("projects")} style={{ background: t.accent, color: "#fff", border: "none", borderRadius: 10, padding: "13px 30px", fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 24px ${t.accent}40`, transition: "transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 28px ${t.accent}50`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = `0 4px 24px ${t.accent}40`; }}>
                View Projects →
              </button>
              <button onClick={() => go("contact")} style={{ background: "transparent", color: t.text, border: `1.5px solid ${t.border}`, borderRadius: 10, padding: "13px 28px", fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = t.accent; e.currentTarget.style.color = t.accent; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.color = t.text; }}>
                Say Hello!
              </button>
            </div>

            {/* live stats from github */}
            {ghUser && (
              <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
                {[["Public Repos", ghUser.public_repos], ["Followers", ghUser.followers], ["CGPA", "8.67"]].map(([l, v]) => (
                  <div key={l}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: t.text, letterSpacing: "-0.02em" }}>{v}<span style={{ color: t.accent }}>.</span></div>
                    <div style={{ fontSize: 12, color: t.textMuted, fontWeight: 500 }}>{l}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — photo blob */}
          <div style={{ flexShrink: 0, position: "relative", width: "clamp(220px,28vw,340px)", height: "clamp(220px,28vw,340px)" }}>
            {/* blob ring */}
            <div style={{ position: "absolute", inset: -6, background: `linear-gradient(135deg,#6C63FF,#FF6584,#43C6AC)`, animation: "morph 8s ease-in-out infinite", borderRadius: "42% 56% 72% 28% / 42% 42% 56% 48%", opacity: 0.8 }} />
            <div style={{ position: "absolute", inset: 6, background: t.bg, animation: "morph 8s ease-in-out infinite", borderRadius: "42% 56% 72% 28% / 42% 42% 56% 48%", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {photo
                ? <img src={photo} alt="Anindita" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                : <div style={{ textAlign: "center", padding: 20 }}>
                    <div style={{ fontSize: 56, fontWeight: 900, background: "linear-gradient(135deg,#6C63FF,#FF6584)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1 }}>AD</div>
                  </div>
              }
            </div>



            {/* floating chips */}
            <div style={{ position: "absolute", top: "8%", left: "-28%", background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 12, padding: "10px 14px", boxShadow: isDark ? "0 8px 24px rgba(0,0,0,0.4)" : "0 8px 24px rgba(0,0,0,0.1)", animation: "float 3.5s ease-in-out infinite", whiteSpace: "nowrap" }}>
              <div style={{ fontSize: 10, color: t.textFaint, fontWeight: 600 }}>CGPA</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: t.accent }}>8.67<span style={{ fontSize: 11, color: t.textMuted }}>/10</span></div>
            </div>
            <div style={{ position: "absolute", bottom: "12%", left: "-30%", background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 12, padding: "10px 14px", boxShadow: isDark ? "0 8px 24px rgba(0,0,0,0.4)" : "0 8px 24px rgba(0,0,0,0.1)", animation: "float 4.2s ease-in-out infinite 0.5s", whiteSpace: "nowrap" }}>
              <div style={{ fontSize: 10, color: t.textFaint, fontWeight: 600 }}>EXPERIENCE</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#FF6584" }}>2 Internships</div>
            </div>
            <div style={{ position: "absolute", top: "50%", right: "-22%", transform: "translateY(-50%)", background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 12, padding: "10px 14px", boxShadow: isDark ? "0 8px 24px rgba(0,0,0,0.4)" : "0 8px 24px rgba(0,0,0,0.1)", animation: "float 3.8s ease-in-out infinite 1s", whiteSpace: "nowrap" }}>
              <div style={{ fontSize: 10, color: t.textFaint, fontWeight: 600 }}>PROJECTS</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#43C6AC" }}>4+</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ ABOUT ══ */}
      <section id="about" style={{ padding: "100px clamp(24px,6vw,80px)", background: isDark ? "#0A0A12" : "#F3F4FF" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Reveal>
            <SectionLabel t={t}>About Me</SectionLabel>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.02em", color: t.text, marginBottom: 40, lineHeight: 1.15 }}>
              I am a Professional<br /><span style={{ color: t.accent }}>Software & AI Engineer</span>
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20, alignItems: "stretch" }}>
            {[
              { icon: "🎓", label: "Education", content: (
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: t.text, marginBottom: 4 }}>{ME.education.institute}</div>
                  <div style={{ color: t.textMuted, fontSize: 13, marginBottom: 4 }}>{ME.education.degree}</div>
                  <div style={{ color: t.textFaint, fontSize: 12, marginBottom: 12 }}>{ME.education.period}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: t.accent }}>{ME.education.cgpa} <span style={{ fontSize: 13, color: t.textFaint, fontWeight: 500 }}>CGPA</span></div>
                </div>
              )},
              { icon: "📍", label: "Location", content: (
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: t.text, marginBottom: 6 }}>West Bengal, India</div>
                  <div style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.7 }}>{ME.summary}</div>
                </div>
              )},
              { icon: "🚀", label: "Focus Areas", content: (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {["Full-Stack Development","AI / ML & NLP","LLM Fine-tuning","REST API Design","Computer Vision"].map(s => (
                    <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: t.accent, flexShrink: 0 }} />
                      <span style={{ color: t.textMuted, fontSize: 13 }}>{s}</span>
                    </div>
                  ))}
                </div>
              )},
            ].map(({ icon, label, content }) => (
              <Reveal key={label}>
                <AboutCard icon={icon} label={label} t={t} isDark={isDark}>{content}</AboutCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SKILLS ══ */}
      <section id="skills" style={{ padding: "100px clamp(24px,6vw,80px)", background: t.bg }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <Reveal><SectionLabel t={t}>What I Know</SectionLabel>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.02em", color: t.text, marginBottom: 40, lineHeight: 1.15 }}>Technical Skills</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18, alignItems: "stretch" }}>
            {ME.skills.map(({ cat, color, items }, i) => (
              <Reveal key={cat} delay={i * 0.08}>
                <SkillCard cat={cat} color={color} items={items} t={t} isDark={isDark} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SOFT SKILLS ══ */}
      <section style={{ padding: "60px clamp(24px,6vw,80px) 100px", background: t.bg }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <Reveal>
            <SectionLabel t={t}>Beyond the Code</SectionLabel>
            <h2 style={{ fontSize: "clamp(24px,3.5vw,38px)", fontWeight: 800, letterSpacing: "-0.02em", color: t.text, marginBottom: 32, lineHeight: 1.15 }}>Soft Skills</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18, alignItems: "stretch" }}>
            {ME.softSkills.map(({ cat, color, items }, i) => (
              <Reveal key={cat} delay={i * 0.08}>
                <SkillCard cat={cat} color={color} items={items} t={t} isDark={isDark} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WORK PROCESS ══ */}
      <section id="process" style={{ padding: "100px clamp(24px,6vw,80px)", background: isDark ? "#0A0A12" : "#F3F4FF" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <SectionLabel t={t}>How I Work</SectionLabel>
              <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.02em", color: t.text, lineHeight: 1.15 }}>
                My Work <span style={{ color: t.accent }}>Process</span>
              </h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20, alignItems: "stretch" }}>
            {ME.process.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.1}>
                <ProcessCard step={step} t={t} isDark={isDark} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PROJECTS ══ */}
      <section id="projects" style={{ padding: "100px clamp(24px,6vw,80px)", background: t.bg }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 40 }}>
              <div>
                <SectionLabel t={t}>My Work</SectionLabel>
                <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.02em", color: t.text, lineHeight: 1.15 }}>
                  Featured <span style={{ color: t.accent }}>Projects</span>
                </h2>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {cats.map(c => (
                  <button key={c} onClick={() => setProjFilter(c)} style={{
                    background: projFilter === c ? t.accent : "transparent",
                    color: projFilter === c ? "#fff" : t.textMuted,
                    border: `1.5px solid ${projFilter === c ? t.accent : t.border}`,
                    borderRadius: 8, padding: "7px 18px", fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
                  }}>{c}</button>
                ))}
              </div>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 22 }}>
            {filtered.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <ProjectCard p={p} t={t} isDark={isDark} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <div style={{ background: `linear-gradient(135deg,#6C63FF,#FF6584)`, padding: "64px clamp(24px,6vw,80px)", textAlign: "center" }}>
        <Reveal>
          <h2 style={{ fontSize: "clamp(22px,3.5vw,36px)", fontWeight: 800, color: "#fff", marginBottom: 12 }}>Have a project in mind? Let's build something great together.</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: 28, fontSize: 15 }}>I'm always open to interesting collaborations and opportunities.</p>
          <button onClick={() => go("contact")} style={{ background: "#fff", color: "#6C63FF", border: "none", borderRadius: 10, padding: "13px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" }}>Let's Work Together →</button>
        </Reveal>
      </div>

      {/* ══ EXPERIENCE ══ */}
      <section id="experience" style={{ padding: "100px clamp(24px,6vw,80px)", background: isDark ? "#0A0A12" : "#F3F4FF" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <Reveal>
            <SectionLabel t={t}>My Journey</SectionLabel>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.02em", color: t.text, marginBottom: 48, lineHeight: 1.15 }}>
              Work <span style={{ color: t.accent }}>Experience</span>
            </h2>
          </Reveal>
          <div style={{ position: "relative", paddingLeft: 24 }}>
            <div style={{ position: "absolute", left: 6, top: 6, bottom: 6, width: 2, background: `linear-gradient(to bottom,#6C63FF,#FF6584,transparent)`, borderRadius: 2 }} />
            {ME.experience.map((exp, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <ExpCard exp={exp} t={t} isDark={isDark} />
              </Reveal>
            ))}
          </div>

          {/* Certifications */}
          <Reveal>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: t.text, margin: "52px 0 24px" }}>Certifications</h3>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16 }}>
            {ME.certs.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.08}>
                <div style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 14, padding: 20, borderLeft: `4px solid ${c.color}` }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>🏆</div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: c.color, marginBottom: 4 }}>{c.name}</div>
                  <div style={{ color: t.textFaint, fontSize: 12 }}>{c.issuer}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ GITHUB LIVE ══ */}
      <section id="github" style={{ padding: "100px clamp(24px,6vw,80px)", background: t.bg }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <SectionLabel t={t}>GitHub</SectionLabel>
              <span style={{ background: "#22C55E18", color: "#22C55E", border: "1px solid #22C55E30", borderRadius: 20, fontSize: 10, fontWeight: 700, padding: "2px 10px" }}>● LIVE</span>
            </div>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.02em", color: t.text, marginBottom: 8, lineHeight: 1.15 }}>
              GitHub <span style={{ color: t.accent }}>Activity</span>
            </h2>
            <p style={{ color: t.textMuted, fontSize: 14, marginBottom: 44 }}>Data pulled live from the GitHub API on every visit</p>
          </Reveal>

          {ghUser && (
            <div>
              {/* stat pills */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 14, marginBottom: 28 }}>
                {[["📦","Repos",ghUser.public_repos],["👥","Followers",ghUser.followers],["➕","Following",ghUser.following],["📝","Gists",ghUser.public_gists]].map(([ic,l,v]) => (
                  <div key={l} style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 14, padding: "16px 14px", textAlign: "center" }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>{ic}</div>
                    <div style={{ fontSize: 26, fontWeight: 800, color: t.accent }}>{v}</div>
                    <div style={{ fontSize: 11, color: t.textFaint }}>{l}</div>
                  </div>
                ))}
              </div>
              {ghUser.bio && <p style={{ color: t.textMuted, fontSize: 13, fontStyle: "italic", textAlign: "center", marginBottom: 24 }}>"{ghUser.bio}"</p>}

              {/* activity graph */}
              <div style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 16, padding: 20, marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: t.accent, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14 }}>Contribution Activity</div>
                <a href={`https://github.com/${profiles.github}`} target="_blank" rel="noopener noreferrer">
                  <img
                    src={`https://github-readme-activity-graph.vercel.app/graph?username=${profiles.github}&theme=${isDark ? "tokyo-night" : "minimal"}&hide_border=true&area=true&color=6C63FF&line=6C63FF&point=FF6584&area_color=6C63FF`}
                    alt="Contribution graph"
                    style={{ width: "100%", borderRadius: 8 }}
                    onError={e => {
                      e.target.src = `https://ghchart.rshah.org/6C63FF/${profiles.github}`;
                      e.target.onerror = () => e.target.style.display = "none";
                    }}
                  />
                </a>
              </div>

              {/* streak + langs */}
              <GitStatImages profiles={profiles} isDark={isDark} t={t} />

              {/* repos */}
              {ghRepos.length > 0 && (
                <>
                  <div style={{ fontSize: 11, fontWeight: 700, color: t.accent, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14 }}>Recent Repositories</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12 }}>
                    {ghRepos.slice(0, 6).map(repo => (
                      <a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer">
                        <RepoCard repo={repo} t={t} />
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
          {!profiles.github && (
            <div style={{ textAlign: "center", padding: "48px 0", color: t.textFaint }}>GitHub username not configured yet.</div>
          )}
        </div>
      </section>

      {/* ══ CODING PROFILES LIVE ══ */}
      <section id="profiles" style={{ padding: "100px clamp(24px,6vw,80px)", background: isDark ? "#0A0A12" : "#F3F4FF" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <SectionLabel t={t}>Live Stats</SectionLabel>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.02em", color: t.text, marginBottom: 8, lineHeight: 1.15 }}>
              Coding <span style={{ color: t.accent }}>Profiles</span>
            </h2>
            <p style={{ color: t.textMuted, fontSize: 14, marginBottom: 44 }}>Live stats fetched directly from each platform on every visit</p>
          </Reveal>
          <LiveStats profiles={profiles} dark={isDark} t={t} />
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section id="contact" style={{ padding: "100px clamp(24px,6vw,80px) 80px", background: t.bg }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <Reveal>
            <SectionLabel t={t}>Get in Touch</SectionLabel>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-0.02em", color: t.text, marginBottom: 8, lineHeight: 1.15 }}>
              Let's <span style={{ color: t.accent }}>Connect</span>
            </h2>
            <p style={{ color: t.textMuted, fontSize: 14, marginBottom: 40 }}>Open to internships, collaborations and full-time roles.</p>
          </Reveal>
          <ContactForm profiles={profiles} t={t} />
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: isDark ? "#07070F" : "#111827", color: "rgba(255,255,255,0.5)", padding: "32px clamp(24px,6vw,80px)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ fontWeight: 800, fontSize: 16 }}>
          <span style={{ color: "#6C63FF" }}>A</span><span style={{ color: "#fff" }}>nindita</span>
        </div>
        <p style={{ fontSize: 13 }}>Designed & built with ❤️ by Anindita Dutta · {new Date().getFullYear()}</p>
        <div style={{ display: "flex", gap: 12 }}>
          {[["GH", `https://github.com/${profiles.github}`], ["LI", `https://linkedin.com/in/${profiles.linkedin}`]].map(([l, url]) => (
            <a key={l} href={url} target="_blank" rel="noopener noreferrer" style={{ color: "#fff", fontSize: 12, fontWeight: 700, background: "rgba(255,255,255,0.08)", borderRadius: 8, padding: "6px 12px" }}>{l} ↗</a>
          ))}
        </div>
      </footer>

      {/* back to top */}
      {scroll > 15 && (
        <button onClick={() => go("home")} style={{ position: "fixed", bottom: 24, right: 24, zIndex: 999, background: t.accent, color: "#fff", border: "none", borderRadius: "50%", width: 46, height: 46, fontSize: 20, cursor: "pointer", boxShadow: `0 4px 18px ${t.accent}55`, transition: "transform 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
          onMouseLeave={e => e.currentTarget.style.transform = ""}>↑</button>
      )}


    </div>
  );
}

// ─── ABOUT CARD ─────────────────────────────────────────────────────────────
function AboutCard({ icon, label, children, t, isDark }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: hov ? t.bg2 : (isDark ? "rgba(255,255,255,0.03)" : "#fff"),
      border: `1px solid ${hov ? "#6C63FF40" : t.border}`,
      borderRadius: 16, padding: 24,
      transition: "all 0.25s ease",
      height: "100%",
      boxSizing: "border-box",
      boxShadow: hov ? "0 8px 32px rgba(108,99,255,0.12)" : (isDark ? "none" : "0 2px 12px rgba(0,0,0,0.05)"),
    }}>
      <div style={{ fontSize: 26, marginBottom: 10 }}>{icon}</div>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#6C63FF", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>{label}</div>
      {children}
    </div>
  );
}

// ─── SKILL CARD ─────────────────────────────────────────────────────────────
function SkillCard({ cat, color, items, t, isDark }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: hov ? (isDark ? "rgba(255,255,255,0.06)" : "#fff") : (isDark ? "rgba(255,255,255,0.03)" : "#fff"),
      border: `1px solid ${hov ? color + "45" : t.border}`,
      borderRadius: 16, padding: 22,
      transition: "all 0.25s ease",
      height: "100%",
      boxSizing: "border-box",
      boxShadow: hov ? `0 6px 24px ${color}18` : (isDark ? "none" : "0 2px 10px rgba(0,0,0,0.04)"),
    }}>
      <div style={{ fontWeight: 700, fontSize: 11, color, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14 }}>{cat}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
        {items.map(sk => <SkillPill key={sk} sk={sk} color={color} t={t} />)}
      </div>
    </div>
  );
}

function SkillPill({ sk, color, t }) {
  const [hov, setHov] = useState(false);
  return (
    <span onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: hov ? color + "20" : t.bg3,
      color: hov ? color : t.textMuted,
      border: `1px solid ${hov ? color + "50" : t.border}`,
      borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 500,
      transition: "all 0.18s", cursor: "default",
    }}>{sk}</span>
  );
}

// ─── PROCESS CARD ───────────────────────────────────────────────────────────
function ProcessCard({ step, t, isDark }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: hov ? "#6C63FF" : (isDark ? "rgba(255,255,255,0.03)" : "#fff"),
      border: `1px solid ${hov ? "#6C63FF" : t.border}`,
      borderRadius: 16, padding: 28,
      transition: "all 0.3s ease",
      height: "100%",
      boxSizing: "border-box",
      boxShadow: hov ? "0 12px 36px rgba(108,99,255,0.3)" : (isDark ? "none" : "0 2px 10px rgba(0,0,0,0.04)"),
    }}>
      <div style={{ fontSize: 36, fontWeight: 900, color: hov ? "rgba(255,255,255,0.25)" : t.border, marginBottom: 16, lineHeight: 1 }}>{step.n}</div>
      <div style={{ fontWeight: 700, fontSize: 16, color: hov ? "#fff" : t.text, marginBottom: 10 }}>{step.title}</div>
      <div style={{ fontSize: 13, color: hov ? "rgba(255,255,255,0.75)" : t.textMuted, lineHeight: 1.7 }}>{step.desc}</div>
    </div>
  );
}

// ─── PROJECT CARD ───────────────────────────────────────────────────────────
function ProjectCard({ p, t, isDark }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: isDark ? "rgba(255,255,255,0.03)" : "#fff",
      border: `1px solid ${hov ? p.color + "55" : t.border}`,
      borderRadius: 16, padding: 24, display: "flex", flexDirection: "column", gap: 12,
      transition: "all 0.28s ease",
      transform: hov ? "translateY(-5px)" : "none",
      boxShadow: hov ? `0 16px 40px ${p.color}20` : (isDark ? "none" : "0 2px 12px rgba(0,0,0,0.05)"),
    }}>
      {/* top color bar */}
      <div style={{ height: 4, borderRadius: 2, background: `linear-gradient(90deg,${p.color},${p.color}88)`, marginBottom: 4 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <h3 style={{ fontWeight: 700, fontSize: 15, color: t.text, lineHeight: 1.3 }}>{p.name}</h3>
        <span style={{ background: p.color + "18", color: p.color, border: `1px solid ${p.color}30`, borderRadius: 6, fontSize: 10, fontWeight: 700, padding: "3px 8px", flexShrink: 0 }}>{p.cat}</span>
      </div>
      <p style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.65, flex: 1 }}>{p.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {p.tags.map(tag => (
          <span key={tag} style={{ background: p.color + "12", color: p.color, border: `1px solid ${p.color}25`, borderRadius: 5, fontSize: 10, fontWeight: 600, padding: "2px 8px" }}>{tag}</span>
        ))}
      </div>
      <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ color: p.color, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
        View on GitHub ↗
      </a>
    </div>
  );
}

// ─── EXP CARD ───────────────────────────────────────────────────────────────
function ExpCard({ exp, t, isDark }) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{ position: "relative", marginBottom: 24, paddingLeft: 22 }}>
      <div style={{ position: "absolute", left: -22, top: 18, width: 14, height: 14, borderRadius: "50%", background: exp.color, boxShadow: `0 0 8px ${exp.color}88`, border: `2px solid ${isDark ? "#0A0A12" : "#F3F4FF"}` }} />
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
        background: isDark ? "rgba(255,255,255,0.03)" : "#fff",
        border: `1px solid ${hov ? exp.color + "45" : t.border}`,
        borderRadius: 14, padding: "20px 22px",
        transition: "all 0.25s ease",
        boxShadow: hov ? `0 6px 24px ${exp.color}15` : (isDark ? "none" : "0 2px 10px rgba(0,0,0,0.04)"),
        borderLeft: `3px solid ${exp.color}`,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: t.text }}>{exp.role}</div>
            <div style={{ color: exp.color, fontSize: 13, fontWeight: 600, marginTop: 3 }}>{exp.company}</div>
          </div>
          <span style={{ background: exp.color + "15", color: exp.color, border: `1px solid ${exp.color}30`, borderRadius: 6, fontSize: 11, fontWeight: 700, padding: "4px 10px", flexShrink: 0 }}>{exp.period}</span>
        </div>
        <ul style={{ margin: 0, paddingLeft: 16, color: t.textMuted, fontSize: 13, lineHeight: 1.8 }}>
          {exp.points.map((pt, i) => <li key={i}>{pt}</li>)}
        </ul>
      </div>
    </div>
  );
}

// ─── GIT STAT IMAGES ────────────────────────────────────────────────────────
function GitStatImages({ profiles, isDark, t }) {
  const [show, setShow] = useState([true, true]);
  const srcs = [
    `https://github-readme-streak-stats.herokuapp.com/?user=${profiles.github}&theme=${isDark ? "tokyonight" : "default"}&hide_border=true`,
    `https://github-readme-stats.vercel.app/api/top-langs/?username=${profiles.github}&layout=compact&theme=${isDark ? "tokyonight" : "default"}&hide_border=true&bg_color=00000000`,
  ];
  const visible = srcs.filter((_, i) => show[i]);
  if (visible.length === 0) return null;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${visible.length},1fr)`, gap: 16, marginBottom: 20 }}>
      {srcs.map((src, i) => show[i] ? (
        <div key={i} style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 16, padding: 16 }}>
          <a href={`https://github.com/${profiles.github}`} target="_blank" rel="noopener noreferrer">
            <img src={src} alt="GitHub stats" style={{ width: "100%", borderRadius: 6 }}
              onError={() => setShow(s => { const n = [...s]; n[i] = false; return n; })} />
          </a>
        </div>
      ) : null)}
    </div>
  );
}

// ─── REPO CARD ──────────────────────────────────────────────────────────────
function RepoCard({ repo, t }) {
  const [hov, setHov] = useState(false);
  const LC = { JavaScript:"#F7DF1E", Python:"#3572A5", Java:"#B07219", TypeScript:"#2B7489", HTML:"#E34C26", CSS:"#563D7C", C:"#555", "C++":"#F34B7D" };
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: hov ? t.bg2 : t.bg3,
      border: `1px solid ${hov ? "#6C63FF40" : t.border}`,
      borderRadius: 12, padding: "14px 16px",
      transition: "all 0.22s", cursor: "pointer",
    }}>
      <div style={{ fontWeight: 700, fontSize: 13, color: "#6C63FF", marginBottom: 5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{repo.name}</div>
      <div style={{ color: t.textMuted, fontSize: 12, marginBottom: 10, lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", minHeight: 30 }}>{repo.description || "No description"}</div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {repo.language && (
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: LC[repo.language] || "#888" }} />
            <span style={{ fontSize: 11, color: t.textFaint }}>{repo.language}</span>
          </div>
        )}
        <span style={{ fontSize: 11, color: t.textFaint }}>⭐ {repo.stargazers_count}</span>
        <span style={{ fontSize: 11, color: t.textFaint }}>🍴 {repo.forks_count}</span>
      </div>
    </div>
  );
}

// ─── CONTACT FORM ───────────────────────────────────────────────────────────
function ContactForm({ profiles, t }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const inp = { background: t.bg3, border: `1.5px solid ${t.border}`, borderRadius: 10, color: t.text, padding: "12px 16px", fontSize: 14, width: "100%", fontFamily: "inherit", transition: "all 0.2s" };

  if (sent) return (
    <div style={{ textAlign: "center", padding: "52px 0" }}>
      <div style={{ fontSize: 48, marginBottom: 14 }}>✅</div>
      <div style={{ fontWeight: 700, fontSize: 18, color: "#22C55E", marginBottom: 8 }}>Mail client opened!</div>
      <p style={{ color: t.textFaint, marginBottom: 20 }}>Your message is pre-filled and ready to send.</p>
      <button onClick={() => setSent(false)} style={{ background: "transparent", color: t.accent, border: `1.5px solid ${t.accent}`, borderRadius: 8, padding: "8px 22px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Send Another</button>
    </div>
  );

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }}>
        {[
          { icon: "📧", label: "Email", val: profiles.email, url: `mailto:${profiles.email}`, color: "#43C6AC" },
          { icon: "💼", label: "LinkedIn", val: `/${profiles.linkedin}`, url: `https://linkedin.com/in/${profiles.linkedin}`, color: "#0A66C2" },
        ].map(({ icon, label, val, url, color }) => (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 10, background: t.bg3, border: `1.5px solid ${t.border}`, borderRadius: 12, padding: "12px 14px", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.background = color + "10"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.background = t.bg3; }}
          >
            <span style={{ fontSize: 20 }}>{icon}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 12, color: t.textFaint, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
              <div style={{ color, fontSize: 12, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 140 }}>{val}</div>
            </div>
          </a>
        ))}
      </div>
      <form onSubmit={e => {
        e.preventDefault(); setSending(true);
        setTimeout(() => {
          window.location.href = `mailto:${profiles.email}?subject=Portfolio Contact from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message + "\n\nFrom: " + form.email)}`;
          setSent(true); setSending(false);
        }, 800);
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <input required placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inp} />
          <input required type="email" placeholder="Your Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={inp} />
          <textarea required rows={5} placeholder="Your message…" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ ...inp, resize: "vertical" }} />
          <button type="submit" disabled={sending} style={{ background: t.accent, color: "#fff", border: "none", borderRadius: 10, padding: "14px", fontSize: 14, fontWeight: 700, cursor: "pointer", opacity: sending ? 0.7 : 1, transition: "all 0.2s", boxShadow: `0 4px 20px ${t.accent}35` }}
            onMouseEnter={e => { if (!sending) e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => e.currentTarget.style.transform = ""}>
            {sending ? "Opening mail…" : "Send Message →"}
          </button>
        </div>
      </form>
    </div>
  );
}

// ─── EDIT MODAL ─────────────────────────────────────────────────────────────
function EditModal({ profiles, onSave, onClose, t }) {
  const [form, setForm] = useState({ ...profiles });
  const fields = [
    { key: "github",      icon: "🐙", label: "GitHub Username",       ph: "anindita-19" },
    { key: "linkedin",    icon: "💼", label: "LinkedIn Username",     ph: "aninditadutta13" },
    { key: "leetcode",    icon: "🧩", label: "LeetCode Username",     ph: "anindita_dutta" },
    { key: "gfg",         icon: "🌿", label: "GeeksforGeeks Username",ph: "aninditadvn6j" },
    { key: "hackerrank",  icon: "✅", label: "HackerRank Username",   ph: "anindita_dutta22" },
    { key: "huggingface", icon: "🤗", label: "Hugging Face Username", ph: "your-hf-username" },
    { key: "email",       icon: "📧", label: "Email Address",         ph: "you@email.com" },
  ];
  const inp = { background: t.bg3, border: `1.5px solid ${t.border}`, borderRadius: 8, color: t.text, padding: "9px 13px", fontSize: 13, width: "100%", fontFamily: "inherit", transition: "all 0.2s" };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", backdropFilter: "blur(12px)", zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: 20, padding: 32, width: "100%", maxWidth: 460, maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <h2 style={{ fontWeight: 800, fontSize: 19, color: t.accent }}>✎ Edit Profiles</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: t.textFaint, fontSize: 22, cursor: "pointer", lineHeight: 1 }}>✕</button>
        </div>
        <p style={{ color: t.textFaint, fontSize: 12, marginBottom: 22 }}>Saved in your browser. GitHub stats refresh automatically after saving.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
          {fields.map(({ key, icon, label, ph }) => (
            <div key={key}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: t.textMuted, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.07em" }}>{icon} {label}</label>
              <input value={form[key] || ""} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={ph} style={inp} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
          <button onClick={() => onSave(form)} style={{ flex: 1, background: t.accent, color: "#fff", border: "none", borderRadius: 10, padding: "12px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Save & Apply</button>
          <button onClick={onClose} style={{ background: "transparent", color: t.textMuted, border: `1.5px solid ${t.border}`, borderRadius: 10, padding: "12px 18px", cursor: "pointer", fontSize: 13 }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}