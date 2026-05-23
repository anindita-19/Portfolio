/**
 * LiveStats.jsx
 * ─────────────────────────────────────────────────────────────────────────
 * Drop this component anywhere in your portfolio.
 * All stats are fetched LIVE from each platform's public API on every page load.
 *
 * APIs used:
 *   GitHub      → api.github.com (official, no auth needed for public data)
 *   LeetCode    → leetcode.com/graphql (public GraphQL, CORS proxy via corsproxy.io)
 *   GFG         → gfg-stats.tashif.codes (unofficial public API)
 *   Hugging Face → huggingface.co/api/users (official public API)
 *   HackerRank  → no public stats API; shows embedded badge SVG image
 * ─────────────────────────────────────────────────────────────────────────
 */

import { useState, useEffect } from "react";

// ── colour map for difficulty rings ───────────────────────────────────────
const DIFF_COLOR = { Easy: "#22c55e", Medium: "#f59e0b", Hard: "#ef4444" };

// ── tiny reusable primitives ──────────────────────────────────────────────
function Card({ children, accent = "#6366f1", style = {}, dark = true }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: dark
          ? (hov ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)")
          : (hov ? "#fff" : "#f9fafb"),
        border: `1px solid ${hov ? accent + "55" : (dark ? "rgba(255,255,255,0.07)" : "#E5E7EB")}`,
        borderRadius: 16,
        padding: 22,
        transition: "all 0.25s ease",
        boxShadow: hov ? `0 6px 24px ${accent}18` : (dark ? "none" : "0 2px 10px rgba(0,0,0,0.04)"),
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function StatRow({ label, value, color = "#a5b4fc", dark = true }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0", borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.05)" : "#E5E7EB"}` }}>
      <span style={{ color: dark ? "rgba(226,232,240,0.55)" : "#6B7280", fontSize: 12.5 }}>{label}</span>
      <span style={{ color, fontWeight: 700, fontSize: 13.5 }}>{value ?? "—"}</span>
    </div>
  );
}

function Spinner() {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: 28 }}>
      <div style={{ width: 24, height: 24, border: "2px solid rgba(99,102,241,0.25)", borderTopColor: "#6366f1", borderRadius: "50%", animation: "spin 0.75s linear infinite" }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

function ErrorNote({ msg, dark = true }) {
  return <div style={{ color: dark ? "rgba(255,255,255,0.28)" : "#9CA3AF", fontSize: 12, fontStyle: "italic", padding: "12px 0" }}>{msg}</div>;
}

function PlatformHeader({ icon, name, username, url, color, dark = true }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
      <span style={{ fontSize: 22 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 14.5, color: dark ? "#fff" : "#111827" }}>{name}</div>
        {username && (
          <a href={url} target="_blank" rel="noopener noreferrer" style={{ color, fontSize: 11.5, textDecoration: "none", opacity: 0.8 }}>
            @{username} ↗
          </a>
        )}
      </div>
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} title="Live" />
    </div>
  );
}

// ── Donut chart for solved counts ─────────────────────────────────────────
function DonutStat({ easy = 0, medium = 0, hard = 0, dark = true }) {
  const total = easy + medium + hard;
  if (!total) return null;
  const r = 36, cx = 46, cy = 46, circ = 2 * Math.PI * r;
  const eAngle = (easy / total) * circ;
  const mAngle = (medium / total) * circ;
  const hAngle = (hard / total) * circ;
  const textMain = dark ? "#fff" : "#111827";
  const textSub = dark ? "rgba(255,255,255,0.4)" : "#9CA3AF";
  const labelColor = dark ? "rgba(255,255,255,0.55)" : "#6B7280";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "10px 0" }}>
      <svg width={92} height={92} viewBox="0 0 92 92">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ef4444" strokeWidth={9}
          strokeDasharray={`${hAngle} ${circ - hAngle}`}
          strokeDashoffset={0} transform={`rotate(-90 ${cx} ${cy})`} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f59e0b" strokeWidth={9}
          strokeDasharray={`${mAngle} ${circ - mAngle}`}
          strokeDashoffset={-hAngle} transform={`rotate(-90 ${cx} ${cy})`} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#22c55e" strokeWidth={9}
          strokeDasharray={`${eAngle} ${circ - eAngle}`}
          strokeDashoffset={-(hAngle + mAngle)} transform={`rotate(-90 ${cx} ${cy})`} />
        <text x={cx} y={cy - 6} textAnchor="middle" fill={textMain} fontSize={16} fontWeight={700}>{total}</text>
        <text x={cx} y={cy + 10} textAnchor="middle" fill={textSub} fontSize={9}>solved</text>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {[["Easy", easy, "#22c55e"], ["Medium", medium, "#f59e0b"], ["Hard", hard, "#ef4444"]].map(([l, v, c]) => (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: c, flexShrink: 0 }} />
            <span style={{ color: labelColor, fontSize: 12 }}>{l}</span>
            <span style={{ color: c, fontWeight: 700, fontSize: 13, marginLeft: "auto", paddingLeft: 8 }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ── GITHUB ────────────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════
function GitHubCard({ username, dark = true }) {
  const [data, setData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const muted = dark ? "rgba(226,232,240,0.5)" : "#6B7280";
  const faint = dark ? "rgba(255,255,255,0.3)" : "#9CA3AF";
  const rowBg = dark ? "rgba(255,255,255,0.04)" : "#F3F4F6";
  const rowLabel = dark ? "rgba(255,255,255,0.38)" : "#9CA3AF";
  const repoBg = dark ? "rgba(255,255,255,0.03)" : "#F9FAFB";
  const repoBorder = dark ? "rgba(255,255,255,0.06)" : "#E5E7EB";

  useEffect(() => {
    if (!username) return;
    setLoading(true);
    setError(null);
    Promise.all([
      fetch(`https://api.github.com/users/${username}`).then(r => r.json()),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`).then(r => r.json()),
    ])
      .then(([user, rp]) => {
        if (user.message) throw new Error(user.message);
        setData(user);
        setRepos(Array.isArray(rp) ? rp : []);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [username]);

  return (
    <Card accent="#6366f1" dark={dark}>
      <PlatformHeader icon="🐙" name="GitHub" username={username} url={`https://github.com/${username}`} color="#6366f1" dark={dark} />
      {loading && <Spinner />}
      {error && <ErrorNote msg={`Could not load: ${error}`} dark={dark} />}
      {data && (
        <>
          {data.bio && <div style={{ color: muted, fontSize: 12, fontStyle: "italic", marginBottom: 12 }}>"{data.bio}"</div>}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
            {[
              ["Public Repos", data.public_repos, "#6366f1"],
              ["Followers", data.followers, "#22d3ee"],
              ["Following", data.following, "#f472b6"],
              ["Public Gists", data.public_gists, "#f59e0b"],
            ].map(([l, v, c]) => (
              <div key={l} style={{ background: rowBg, borderRadius: 8, padding: "10px 12px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: c }}>{v}</div>
                <div style={{ fontSize: 10.5, color: rowLabel, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 10.5, color: faint, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6 }}>Contribution Graph</div>
            <img
              src={`https://ghchart.rshah.org/6366f1/${username}`}
              alt="GitHub contributions"
              style={{ width: "100%", borderRadius: 6, filter: dark ? "brightness(0.9) saturate(1.4)" : "saturate(1.2)" }}
              onError={e => { e.target.style.display = "none"; }}
            />
          </div>
          <img
            src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${dark ? "transparent" : "default"}&hide_border=true&title_color=6366f1&text_color=${dark ? "e2e8f0" : "374151"}&bg_color=00000000`}
            alt="Top languages"
            style={{ width: "100%", maxWidth: 320, borderRadius: 6, marginBottom: 10 }}
            onError={e => { e.target.style.display = "none"; }}
          />
          {repos.length > 0 && (
            <div>
              <div style={{ fontSize: 10.5, color: faint, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>Recent Repos</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {repos.map(r => (
                  <a key={r.id} href={r.html_url} target="_blank" rel="noopener noreferrer"
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", background: repoBg, borderRadius: 8, textDecoration: "none", border: `1px solid ${repoBorder}`, transition: "all 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(99,102,241,0.4)"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = repoBorder}
                  >
                    <span style={{ color: "#6366f1", fontSize: 12.5, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "65%" }}>{r.name}</span>
                    <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                      <span style={{ fontSize: 11, color: faint }}>⭐ {r.stargazers_count}</span>
                      {r.language && <span style={{ fontSize: 11, color: faint }}>{r.language}</span>}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      {!username && <ErrorNote msg="Add your GitHub username in Edit Profiles." dark={dark} />}
    </Card>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ── LEETCODE ──────────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════
function LeetCodeCard({ username, dark = true }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;
    setLoading(true);
    setError(null);

    // LeetCode's public GraphQL endpoint — fetched via CORS proxy
    const query = `
      query userProfile($username: String!) {
        matchedUser(username: $username) {
          username
          profile { ranking starRating }
          submitStats: submitStatsGlobal {
            acSubmissionNum { difficulty count }
          }
          badges { name icon }
          userCalendar { streak totalActiveDays }
        }
      }
    `;
    fetch("https://corsproxy.io/?url=https://leetcode.com/graphql/", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Referer": "https://leetcode.com" },
      body: JSON.stringify({ query, variables: { username } }),
    })
      .then(r => r.json())
      .then(res => {
        const u = res?.data?.matchedUser;
        if (!u) throw new Error("User not found");
        const counts = {};
        (u.submitStats?.acSubmissionNum || []).forEach(({ difficulty, count }) => { counts[difficulty] = count; });
        setData({
          username: u.username,
          ranking: u.profile?.ranking,
          rating: u.profile?.starRating,
          total: counts["All"] || 0,
          easy: counts["Easy"] || 0,
          medium: counts["Medium"] || 0,
          hard: counts["Hard"] || 0,
          streak: u.userCalendar?.streak || 0,
          activeDays: u.userCalendar?.totalActiveDays || 0,
          badges: (u.badges || []).slice(0, 4),
        });
      })
      .catch(e => setError("LeetCode data unavailable — CORS restrictions may apply in browsers. Stats will work on your deployed site."))
      .finally(() => setLoading(false));
  }, [username]);

  return (
    <Card accent="#f59e0b" dark={dark}>
      <PlatformHeader icon="🧩" name="LeetCode" username={username} url={`https://leetcode.com/u/${username}`} color="#f59e0b" dark={dark} />
      {loading && <Spinner />}
      {error && <ErrorNote msg={error} dark={dark} />}
      {data && (
        <>
          <DonutStat easy={data.easy} medium={data.medium} hard={data.hard} dark={dark} />
          <div style={{ display: "flex", flexDirection: "column", gap: 1, marginTop: 4 }}>
            <StatRow label="Global Ranking" value={data.ranking ? `#${data.ranking.toLocaleString()}` : "—"} color="#f59e0b" dark={dark} />
            <StatRow label="Current Streak" value={`${data.streak} days`} color="#22d3ee" dark={dark} />
            <StatRow label="Active Days" value={data.activeDays} color="#f472b6" dark={dark} />
          </div>
          {data.badges.length > 0 && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 10.5, color: dark ? "rgba(255,255,255,0.3)" : "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6 }}>Badges</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {data.badges.map((b, i) => (
                  <div key={i} style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 6, padding: "3px 8px", fontSize: 11, color: "#f59e0b" }}>
                    {b.name}
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      {!username && <ErrorNote msg="Add your LeetCode username in Edit Profiles." dark={dark} />}
    </Card>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ── GEEKSFORGEEKS ─────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════
function GFGCard({ username, dark = true }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;
    setLoading(true);
    setError(null);
    // Public GFG stats API by tashif.codes
    fetch(`https://gfg-stats.tashif.codes/${username}`)
      .then(r => r.json())
      .then(d => {
        if (d.error) throw new Error(d.error);
        setData(d);
      })
      .catch(() => {
        // Fallback: try the pratham1singh API
        fetch(`https://gfg-api-fefa.onrender.com/${username}`)
          .then(r => r.json())
          .then(d => setData({
            totalProblemsSolved: d.problems_solved || 0,
            School: d.school || 0,
            Basic: d.basic || 0,
            Easy: d.easy || 0,
            Medium: d.medium || 0,
            Hard: d.hard || 0,
            overallScore: d.overallScore,
            streak: d.streak,
            rank: d.rank,
            instituteName: d.instituteName,
          }))
          .catch(() => setError("GFG data unavailable. The API may be temporarily down."))
          .finally(() => setLoading(false));
        return; // prevent double finally
      })
      .finally(() => setLoading(false));
  }, [username]);

  return (
    <Card accent="#10b981" dark={dark}>
      <PlatformHeader icon="🌿" name="GeeksforGeeks" username={username} url={`https://geeksforgeeks.org/user/${username}`} color="#10b981" dark={dark} />
      {loading && <Spinner />}
      {error && <ErrorNote msg={error} dark={dark} />}
      {data && (
        <>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 14 }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: "#22c55e" }}>{data.totalProblemsSolved || 0}</span>
            <span style={{ color: dark ? "rgba(255,255,255,0.4)" : "#6B7280", fontSize: 13 }}>problems solved</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
            {[
              ["School", data.School || 0, "#94a3b8"],
              ["Basic", data.Basic || 0, "#67e8f9"],
              ["Easy", data.Easy || 0, "#22c55e"],
              ["Medium", data.Medium || 0, "#f59e0b"],
              ["Hard", data.Hard || 0, "#ef4444"],
            ].map(([l, v, c]) => {
              const pct = data.totalProblemsSolved ? Math.round((v / data.totalProblemsSolved) * 100) : 0;
              return (
                <div key={l}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                    <span style={{ fontSize: 11.5, color: dark ? "rgba(255,255,255,0.5)" : "#6B7280" }}>{l}</span>
                    <span style={{ fontSize: 12, color: c, fontWeight: 700 }}>{v}</span>
                  </div>
                  <div style={{ height: 4, background: dark ? "rgba(255,255,255,0.07)" : "#E5E7EB", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: c, borderRadius: 2, transition: "width 1s ease" }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {data.overallScore && <StatRow label="Overall Score" value={data.overallScore} color="#10b981" dark={dark} />}
            {data.streak && <StatRow label="Streak" value={`${data.streak} days`} color="#f472b6" dark={dark} />}
            {data.rank && <StatRow label="Institute Rank" value={`#${data.rank}`} color="#fcd34d" dark={dark} />}
            {data.instituteName && <StatRow label="Institute" value={data.instituteName.length > 30 ? data.instituteName.slice(0, 28) + "…" : data.instituteName} color={dark ? "rgba(226,232,240,0.6)" : "#374151"} dark={dark} />}
          </div>
        </>
      )}
      {!username && <ErrorNote msg="Add your GFG username in Edit Profiles." dark={dark} />}
    </Card>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ── HACKERRANK ────────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════
function HackerRankCard({ username, dark = true }) {
  return (
    <Card accent="#22d3ee" dark={dark}>
      <PlatformHeader icon="✅" name="HackerRank" username={username} url={`https://hackerrank.com/${username}`} color="#22d3ee" dark={dark} />
      {username ? (
        <>
          <div style={{ fontSize: 11.5, color: dark ? "rgba(255,255,255,0.3)" : "#9CA3AF", marginBottom: 12 }}>
            HackerRank doesn't expose a public stats API — showing your official profile badge below.
          </div>
          <a href={`https://www.hackerrank.com/${username}`} target="_blank" rel="noopener noreferrer">
            <img
              src={`https://www.hackerrank.com/profile/${username}/badge/gold`}
              alt="HackerRank badge"
              style={{ maxWidth: "100%", borderRadius: 8 }}
              onError={e => { e.target.style.display = "none"; }}
            />
          </a>
          <img
            src={`https://hackerrank-badges.vercel.app/${username}`}
            alt="HackerRank badges"
            style={{ maxWidth: "100%", borderRadius: 8, marginTop: 8 }}
            onError={e => { e.target.style.display = "none"; }}
          />
          <a href={`https://hackerrank.com/${username}`} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-block", marginTop: 12, color: "#22d3ee", fontSize: 12.5, fontWeight: 600, textDecoration: "none" }}>
            View full profile on HackerRank ↗
          </a>
        </>
      ) : (
        <ErrorNote msg="Add your HackerRank username in Edit Profiles." dark={dark} />
      )}
    </Card>
  );
}
// ══════════════════════════════════════════════════════════════════════════
function HuggingFaceCard({ username, dark = true }) {
  const [data, setData] = useState(null);
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const faint = dark ? "rgba(255,255,255,0.3)" : "#9CA3AF";
  const textColor = dark ? "#fff" : "#111827";
  const muted = dark ? "rgba(226,232,240,0.5)" : "#6B7280";

  useEffect(() => {
    if (!username) return;
    setLoading(true);
    setError(null);
    Promise.all([
      fetch(`https://huggingface.co/api/users/${username}`).then(r => r.json()),
      fetch(`https://huggingface.co/api/models?author=${username}&limit=4&sort=likes`).then(r => r.json()),
    ])
      .then(([user, mdls]) => {
        if (user.error) throw new Error(user.error);
        setData(user);
        setModels(Array.isArray(mdls) ? mdls : []);
      })
      .catch(e => setError(`HF data unavailable: ${e.message}`))
      .finally(() => setLoading(false));
  }, [username]);

  return (
    <Card accent="#f472b6" dark={dark}>
      <PlatformHeader icon="🤗" name="Hugging Face" username={username} url={`https://huggingface.co/${username}`} color="#f472b6" dark={dark} />
      {loading && <Spinner />}
      {error && <ErrorNote msg={error} dark={dark} />}
      {data && (
        <>
          {data.fullname && <div style={{ fontWeight: 700, fontSize: 13.5, color: textColor, marginBottom: 4 }}>{data.fullname}</div>}
          {data.bio && <div style={{ color: muted, fontSize: 12, marginBottom: 12 }}>{data.bio}</div>}
          <div style={{ display: "flex", flexDirection: "column", gap: 1, marginBottom: 12 }}>
            <StatRow label="Public Models" value={data.numModels ?? models.length} color="#f472b6" dark={dark} />
            <StatRow label="Datasets" value={data.numDatasets ?? "—"} color="#c4b5fd" dark={dark} />
            <StatRow label="Spaces" value={data.numSpaces ?? "—"} color="#67e8f9" dark={dark} />
            <StatRow label="Followers" value={data.numFollowers ?? "—"} color="#fcd34d" dark={dark} />
          </div>
          {models.length > 0 && (
            <div>
              <div style={{ fontSize: 10.5, color: faint, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>Models</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {models.map(m => (
                  <a key={m.id} href={`https://huggingface.co/${m.id}`} target="_blank" rel="noopener noreferrer"
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 10px", background: "rgba(244,114,182,0.06)", borderRadius: 7, textDecoration: "none", border: "1px solid rgba(244,114,182,0.12)", transition: "all 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(244,114,182,0.35)"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(244,114,182,0.12)"}
                  >
                    <span style={{ color: "#f472b6", fontSize: 12, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "70%" }}>{m.id.split("/")[1] || m.id}</span>
                    <span style={{ fontSize: 11, color: faint, flexShrink: 0 }}>❤️ {m.likes ?? 0}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      {!username && <ErrorNote msg="Add your Hugging Face username in Edit Profiles." dark={dark} />}
    </Card>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ── LINKEDIN ─────────────────────────────────────────────────────────────
// LinkedIn has NO public API for profile stats. We show a nice static card.
// ══════════════════════════════════════════════════════════════════════════
function LinkedInCard({ username, dark = true }) {
  return (
    <Card accent="#60a5fa" dark={dark}>
      <PlatformHeader icon="💼" name="LinkedIn" username={username} url={`https://linkedin.com/in/${username}`} color="#60a5fa" dark={dark} />
      {username ? (
        <div>
          <div style={{ color: dark ? "rgba(255,255,255,0.4)" : "#6B7280", fontSize: 12.5, marginBottom: 14, lineHeight: 1.6 }}>
            LinkedIn does not provide a public stats API. Connect on LinkedIn to view full profile, experience, and recommendations.
          </div>
          <a href={`https://linkedin.com/in/${username}`} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-block", background: "rgba(96,165,250,0.15)", color: "#60a5fa", border: "1px solid rgba(96,165,250,0.3)", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
            View LinkedIn Profile ↗
          </a>
        </div>
      ) : (
        <ErrorNote msg="Add your LinkedIn username in Edit Profiles." dark={dark} />
      )}
    </Card>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ── MAIN EXPORT ───────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════
export default function LiveStats({ profiles = {}, dark = true, t = {} }) {
  const textFaint = dark ? "rgba(255,255,255,0.3)" : "#9CA3AF";
  return (
    <div style={{ fontFamily: "inherit" }}>
      {/* Section label */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e", animation: "pulse 2s ease-in-out infinite" }} />
        <span style={{ fontSize: 12, color: textFaint, letterSpacing: "0.06em", textTransform: "uppercase" }}>Live — fetched on every visit</span>
        <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
        <GitHubCard username={profiles.github} dark={dark} />
        <LeetCodeCard username={profiles.leetcode} dark={dark} />
        <GFGCard username={profiles.gfg} dark={dark} />
        <HackerRankCard username={profiles.hackerrank} dark={dark} />
        <HuggingFaceCard username={profiles.huggingface} dark={dark} />
        <LinkedInCard username={profiles.linkedin} dark={dark} />
      </div>
    </div>
  );
}