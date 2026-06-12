"use client";

import { useState, useEffect, useRef } from "react";
import { EventSearch } from "@/types";

function IconSend() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}
function IconPin() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function IconCost() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}
function IconDollar() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}
function IconSparkle() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
function IconGlobe() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
function IconFlag() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  );
}

function LoadingState() {
  const messages = ["Scanning venues across India…", "Comparing international options…", "Calculating INR estimates…", "Crafting your dual proposal…", "Almost ready…"];
  const [msgIndex, setMsgIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setMsgIndex((i) => (i + 1) % messages.length), 1800);
    return () => clearInterval(interval);
  }, []);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "64px 0", gap: "24px" }}>
      <div style={{ position: "relative", width: "64px", height: "64px" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "2px solid transparent", borderTopColor: "var(--gold)", borderRightColor: "var(--gold-light)", animation: "spin 1s linear infinite" }} />
        <div style={{ position: "absolute", inset: "8px", borderRadius: "50%", border: "1px solid transparent", borderBottomColor: "var(--gold)", animation: "spin 1.5s linear infinite reverse" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)", fontSize: "20px" }}>✦</div>
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        <div className="dot-1" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--gold)" }} />
        <div className="dot-2" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--gold)" }} />
        <div className="dot-3" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--gold)" }} />
      </div>
      <p className="font-display" style={{ color: "var(--ink-muted)", fontSize: "13px", fontWeight: 500, letterSpacing: "0.05em" }}>{messages[msgIndex]}</p>
    </div>
  );
}

function VenueCard({ venue, type }: { venue: { venueName: string; location: string; estimatedCost: string; whyItFits: string }; type: "indian" | "international" }) {
  const isIndian = type === "indian";
  return (
    <div
      className="venue-card"
      style={{
        height: "100%",
        borderRadius: "14px",
        overflow: "hidden",
        background: "var(--card)",
        border: `1px solid ${isIndian ? "#D4A849" : "#7B9FD4"}`,
        boxShadow: isIndian ? "0 2px 16px rgba(201,168,76,0.1)" : "0 2px 16px rgba(100,140,220,0.1)",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      {/* Type badge header */}
      <div style={{
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        background: isIndian ? "linear-gradient(135deg, #FFF8E7, #FFF3D0)" : "linear-gradient(135deg, #EEF3FF, #E6EDFF)",
        borderBottom: `1px solid ${isIndian ? "#F0D88A" : "#B8CCEF"}`,
      }}>
        <span style={{ fontSize: "16px" }}>{isIndian ? "🇮🇳" : "🌍"}</span>
        <div>
          <p className="font-display" style={{
            fontSize: "10px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            color: isIndian ? "#8B6A1F" : "#3A5A9B",
          }}>
            {isIndian ? "Best in India" : "International Pick"}
          </p>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "4px" }}>
          {isIndian ? <IconFlag /> : <IconGlobe />}
        </div>
      </div>

      {/* Venue name */}
      <div style={{ padding: "16px 16px 8px" }}>
        <h3 className="font-display" style={{
          fontSize: "17px",
          fontWeight: 700,
          letterSpacing: "-0.01em",
          color: "var(--ink)",
          lineHeight: 1.25,
          marginBottom: "10px",
        }}>
          {venue.venueName}
        </h3>

        {/* Location + Cost pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "5px",
            fontSize: "11px", padding: "3px 10px", borderRadius: "999px",
            background: "var(--surface)", color: "var(--ink-soft)",
            border: "1px solid var(--border)",
          }}>
            <IconPin />{venue.location}
          </span>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "5px",
            fontSize: "11px", fontWeight: 600, padding: "3px 10px", borderRadius: "999px",
            background: isIndian ? "var(--gold-light)" : "#EEF3FF",
            color: isIndian ? "#7A5C1E" : "#3A5A9B",
            border: isIndian ? "1px solid #E8D08A" : "1px solid #B8CCEF",
          }}>
            <span style={{ fontSize: "12px", fontWeight: 700 }}>
              {isIndian ? "₹" : "$"}
            </span>
            {venue.estimatedCost}
          </span>
        </div>
      </div>

      {/* Why it fits */}
      <div style={{
        margin: "8px 16px 16px",
        padding: "12px",
        borderRadius: "10px",
        background: isIndian ? "#FFFCF2" : "#F6F8FF",
        border: `1px solid ${isIndian ? "#F0E4B0" : "#D0DAFA"}`,
        flex: 1,
      }}>
        <div className="font-display" style={{
          display: "flex", alignItems: "center", gap: "6px",
          marginBottom: "6px", fontSize: "10px", fontWeight: 700,
          textTransform: "uppercase", letterSpacing: "0.1em",
          color: isIndian ? "var(--gold)" : "#5577CC",
        }}>
          <IconSparkle />Why it fits
        </div>
        <p style={{ fontSize: "12px", lineHeight: 1.65, color: "var(--ink-soft)" }}>
          {venue.whyItFits}
        </p>
      </div>
    </div>
  );
}

function ProposalCard({ item, isNew = false }: { item: EventSearch; isNew?: boolean }) {
  const formattedDate = new Date(item.createdAt).toLocaleDateString("en-IN", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
  });

  return (
    <div className={isNew ? "card-enter" : ""} style={{
      borderRadius: "16px",
      overflow: "hidden",
      background: "var(--card)",
      border: isNew ? "1px solid var(--gold)" : "1px solid var(--border)",
      boxShadow: isNew ? "0 0 0 4px var(--gold-glow), 0 8px 32px rgba(0,0,0,0.08)" : "0 2px 12px rgba(0,0,0,0.04)",
    }}>
      {/* Card header — query + timestamp */}
      <div style={{
        padding: "14px 20px",
        display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px",
        background: isNew ? "var(--gold-glow)" : "var(--surface)",
        borderBottom: "1px solid var(--border)",
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          {isNew && (
            <span className="font-display" style={{
              display: "inline-flex", alignItems: "center", gap: "4px",
              fontSize: "10px", fontWeight: 700, textTransform: "uppercase",
              letterSpacing: "0.12em", marginBottom: "6px", padding: "2px 10px",
              borderRadius: "999px", color: "var(--gold)", background: "var(--gold-light)",
            }}>
              ✦ New Proposal
            </span>
          )}
          <p style={{ fontSize: "13px", color: "var(--ink-soft)", lineHeight: 1.5 }}>
            "{item.userQuery}"
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0, fontSize: "11px", color: "var(--ink-muted)" }}>
          <IconClock /><span style={{ whiteSpace: "nowrap" }}>{formattedDate}</span>
        </div>
      </div>

      {/* Two venue cards side by side — equal width grid */}
      <div className="venue-grid" style={{ padding: "16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", alignItems: "stretch" }}>
        <VenueCard venue={item.proposal.indian} type="indian" />
        <VenueCard venue={item.proposal.international} type="international" />
      </div>
    </div>
  );
}

function EmptyHistory() {
  return (
    <div style={{ borderRadius: "16px", padding: "48px 24px", textAlign: "center", border: "1.5px dashed var(--border)", background: "var(--card)" }}>
      <div style={{ fontSize: "36px", marginBottom: "12px" }}>🏔️</div>
      <p className="font-display" style={{ fontWeight: 600, color: "var(--ink)", marginBottom: "4px" }}>No searches yet</p>
      <p style={{ fontSize: "13px", color: "var(--ink-muted)" }}>Describe your event above and get Indian + international venue proposals.</p>
    </div>
  );
}

const EXAMPLES = [
  "Team offsite for 15 people in Goa, 2 nights, budget ₹2 lakh",
  "Leadership retreat for 10 near Himalayas, 3 days, ₹3.5 lakh",
  "All-hands for 50 people in Bangalore, 1 day, ₹1.5 lakh",
  "Executive offsite for 8, luxury, Mumbai or nearby, ₹5 lakh",
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<EventSearch[]>([]);
  const [latestId, setLatestId] = useState<string | null>(null);
  const [historyLoading, setHistoryLoading] = useState(true);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/history").then((r) => r.json()).then((res) => { if (res.success) setHistory(res.data); }).catch(() => { }).finally(() => setHistoryLoading(false));
  }, []);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = ta.scrollHeight + "px";
  }, [query]);

  async function handleSubmit() {
    if (!query.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/suggest", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query: query.trim() }) });
      const data = await res.json();
      if (!data.success) { setError(data.error || "Something went wrong."); return; }
      setHistory((prev) => [data.data, ...prev]);
      setLatestId(data.data._id);
      setQuery("");
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch { setError("Network error. Please check your connection."); }
    finally { setLoading(false); }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSubmit(); }
  }

  const latest = history.find((h) => h._id === latestId);
  const pastHistory = history.filter((h) => h._id !== latestId);

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface)" }}>

      {/* Nav */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 24px",
        background: "rgba(247,247,251,0.88)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
      }}>
        <span className="font-display gold-shimmer" style={{ fontSize: "20px", fontWeight: 800 }}>✦ Concierge</span>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "16px" }}>🇮🇳</span>
          <span className="font-display" style={{
            fontSize: "11px", fontWeight: 700, padding: "4px 12px", borderRadius: "999px",
            background: "var(--gold-light)", color: "#7A5C1E", border: "1px solid #E8D08A", letterSpacing: "0.05em",
          }}>India + Global</span>
        </div>
      </nav>

      <main style={{ maxWidth: "760px", margin: "0 auto", padding: "0 20px 96px" }}>

        {/* Hero */}
        <div style={{ paddingTop: "52px", paddingBottom: "36px", textAlign: "center" }}>
          <h1 className="font-display" style={{
            fontSize: "clamp(28px, 5vw, 46px)", fontWeight: 800,
            letterSpacing: "-0.03em", lineHeight: 1.15, marginBottom: "14px", color: "var(--ink)",
          }}>
            Plan your <span className="gold-shimmer">perfect offsite</span><br />in plain English.
          </h1>
          <p style={{ fontSize: "14px", color: "var(--ink-muted)", maxWidth: "440px", margin: "0 auto", lineHeight: 1.65 }}>
            Get two tailored venue proposals instantly — one in India, one international — all priced in ₹.
          </p>
        </div>

        {/* Search box */}
        <div style={{
          borderRadius: "16px", overflow: "hidden",
          background: "var(--card)", border: "1.5px solid var(--border)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.06)", marginBottom: "14px",
        }}>
          <textarea
            ref={textareaRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. Team offsite for 15 people in Goa, 2 nights, budget ₹2 lakh…"
            rows={3}
            disabled={loading}
            style={{
              width: "100%", resize: "none", padding: "18px 20px",
              fontSize: "14px", lineHeight: 1.6, background: "transparent",
              color: "var(--ink)", fontFamily: "inherit", minHeight: "88px", border: "none", display: "block",
            }}
          />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", borderTop: "1px solid var(--border)" }}>
            <span style={{ fontSize: "11px", color: "var(--ink-muted)" }}>Enter to search · Shift+Enter for new line</span>
            <button
              onClick={handleSubmit}
              disabled={!query.trim() || loading}
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                padding: "8px 18px", borderRadius: "10px", fontSize: "13px",
                fontWeight: 600, fontFamily: "Syne, sans-serif", border: "none",
                cursor: query.trim() && !loading ? "pointer" : "not-allowed",
                background: query.trim() && !loading ? "var(--ink)" : "var(--border)",
                color: query.trim() && !loading ? "#fff" : "var(--ink-muted)",
                transition: "all 0.2s", opacity: !query.trim() || loading ? 0.5 : 1,
              }}
            >
              {loading
                ? <><div style={{ width: "14px", height: "14px", borderRadius: "50%", border: "2px solid transparent", borderTopColor: "currentColor", animation: "spin 0.8s linear infinite" }} />Planning…</>
                : <><IconSend />Find Venues</>}
            </button>
          </div>
        </div>

        {/* Examples */}
        {!loading && history.length === 0 && (
          <div style={{ marginBottom: "32px" }}>
            <p className="font-display" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--ink-muted)", marginBottom: "10px" }}>Try an example</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {EXAMPLES.map((ex) => (
                <button key={ex} onClick={() => { setQuery(ex); textareaRef.current?.focus(); }}
                  style={{ textAlign: "left", fontSize: "13px", padding: "10px 14px", borderRadius: "10px", background: "var(--card)", border: "1px solid var(--border)", color: "var(--ink-soft)", cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--gold)"; (e.currentTarget as HTMLButtonElement).style.background = "var(--gold-glow)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLButtonElement).style.background = "var(--card)"; }}
                >
                  <span style={{ color: "var(--gold)", marginRight: "8px" }}>→</span>{ex}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={{ marginBottom: "20px", padding: "12px 16px", borderRadius: "10px", background: "#FFF1F1", border: "1px solid #FFD0D0", color: "#C0392B", fontSize: "13px", display: "flex", alignItems: "flex-start", gap: "8px" }}>
            <span>⚠</span><span>{error}</span>
          </div>
        )}

        {/* Loading */}
        {loading && <LoadingState />}

        {/* Latest result */}
        {!loading && latest && (
          <div ref={resultRef} style={{ marginBottom: "40px" }}>
            <p className="font-display" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--ink-muted)", marginBottom: "10px" }}>Your proposal</p>
            <ProposalCard item={latest} isNew />
          </div>
        )}

        {/* History */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
            <p className="font-display" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--ink-muted)" }}>Search history</p>
            {pastHistory.length > 0 && (
              <span style={{ fontSize: "11px", padding: "1px 8px", borderRadius: "999px", background: "var(--border)", color: "var(--ink-soft)" }}>{pastHistory.length}</span>
            )}
          </div>
          {historyLoading ? (
            <div style={{ display: "flex", justifyContent: "center", padding: "40px 0" }}>
              <div style={{ width: "22px", height: "22px", borderRadius: "50%", border: "2px solid transparent", borderTopColor: "var(--gold)", animation: "spin 0.8s linear infinite" }} />
            </div>
          ) : pastHistory.length === 0 && !latest ? (
            <EmptyHistory />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {pastHistory.map((item) => <ProposalCard key={item._id} item={item} />)}
            </div>
          )}
        </div>
      </main>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }

        .venue-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        }

        @media (max-width: 620px) {
          .venue-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}