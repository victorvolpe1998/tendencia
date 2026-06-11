"use client";

import { useState, useEffect, useCallback } from "react";
import { signOut } from "next-auth/react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import Image from "next/image";
import { CATEGORY_CONFIG, type Category } from "@/lib/categories";
import type { NewsItem } from "@/app/api/feeds/route";

const CATEGORIES: { value: Category | "all"; label: string }[] = [
  { value: "all",         label: "Todos" },
  { value: "atualizacao", label: "Atualização" },
  { value: "tendencia",   label: "Tendência" },
  { value: "campanha",    label: "Campanha" },
  { value: "algoritmo",   label: "Algoritmo" },
  { value: "dados",       label: "Dados & Research" },
  { value: "gaming",      label: "Gaming" },
  { value: "geral",       label: "Geral" },
];

const PLACEHOLDER_GRADIENTS = [
  "linear-gradient(145deg,#091F3A,#0D3566)",
  "linear-gradient(145deg,#2A0808,#6B1212)",
  "linear-gradient(145deg,#111010,#1E1C1A)",
  "linear-gradient(145deg,#140A2E,#2D1260)",
  "linear-gradient(145deg,#081408,#143014)",
  "linear-gradient(145deg,#200B00,#4A1E00)",
  "linear-gradient(145deg,#081820,#0D3040)",
  "linear-gradient(145deg,#1A0818,#3A1235)",
];

function getGradient(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = id.charCodeAt(i) + ((h << 5) - h);
  return PLACEHOLDER_GRADIENTS[Math.abs(h) % PLACEHOLDER_GRADIENTS.length];
}

function Tag({ category }: { category: Category }) {
  const cfg = CATEGORY_CONFIG[category];
  return (
    <span style={{
      display: "inline-block", fontSize: 10, fontWeight: 600,
      padding: "3px 9px", borderRadius: 3, letterSpacing: "0.7px",
      textTransform: "uppercase", whiteSpace: "nowrap",
      background: cfg.bg, color: cfg.color, border: `0.5px solid ${cfg.border}`,
    }}>{cfg.label}</span>
  );
}

function timeAgo(date: string) {
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: ptBR });
}

// Full-width hero card with image bg + overlaid text
function HeroCard({ item }: { item: NewsItem }) {
  const [imgError, setImgError] = useState(false);
  return (
    <a href={item.link} target="_blank" rel="noopener noreferrer" style={{
      display: "block", position: "relative", width: "100%", height: 480,
      overflow: "hidden", textDecoration: "none", cursor: "pointer",
      background: getGradient(item.id),
    }}>
      {item.image && !imgError && (
        <Image src={item.image} alt={item.title} fill className="object-cover"
          onError={() => setImgError(true)} unoptimized />
      )}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0.1) 100%)",
      }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px 40px" }}>
        <div style={{ marginBottom: 12 }}>
          <Tag category={item.category} />
          <span style={{ marginLeft: 10, fontSize: 10, color: "var(--accent)", fontWeight: 600, letterSpacing: "0.8px" }}>✦ DESTAQUE</span>
        </div>
        <h1 style={{
          fontSize: 36, fontWeight: 700, lineHeight: 1.15, color: "#fff",
          letterSpacing: -0.8, margin: "0 0 12px", maxWidth: 700,
        }}>{item.title}</h1>
        {item.summary && (
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", margin: "0 0 14px", maxWidth: 600, lineHeight: 1.6 }}>
            {item.summary.slice(0, 160)}…
          </p>
        )}
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", display: "flex", gap: 8, alignItems: "center" }}>
          <span>{item.source}</span>
          <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.3)", display: "inline-block" }} />
          <span>{timeAgo(item.publishedAt)}</span>
        </div>
      </div>
    </a>
  );
}

// Card with image + overlaid title (for the 3-col featured row)
function OverlayCard({ item }: { item: NewsItem }) {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);
  return (
    <a href={item.link} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        display: "block", position: "relative", height: 240,
        overflow: "hidden", textDecoration: "none", cursor: "pointer",
        background: getGradient(item.id), flex: 1,
      }}>
      {item.image && !imgError && (
        <Image src={item.image} alt={item.title} fill
          className="object-cover" style={{ transform: hovered ? "scale(1.04)" : "scale(1)", transition: "transform .4s" }}
          onError={() => setImgError(true)} unoptimized />
      )}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)",
      }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "16px 18px" }}>
        <div style={{ marginBottom: 7 }}><Tag category={item.category} /></div>
        <h2 style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.35, color: "#fff", margin: "0 0 6px" }}>
          {item.title}
        </h2>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>
          {item.source} · {timeAgo(item.publishedAt)}
        </div>
      </div>
    </a>
  );
}

// Horizontal list card: small thumb + text
function ListCard({ item, index }: { item: NewsItem; index: number }) {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);
  return (
    <a href={item.link} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", gap: 12, textDecoration: "none", padding: "9px 4px",
        borderBottom: "0.5px solid var(--border)", alignItems: "center",
        background: hovered ? "var(--bg2)" : "transparent", transition: "background .15s",
      }}>
      <div style={{
        width: 70, height: 50, borderRadius: 4, overflow: "hidden",
        flexShrink: 0, position: "relative", background: getGradient(item.id),
      }}>
        {item.image && !imgError && (
          <Image src={item.image} alt="" fill className="object-cover"
            onError={() => setImgError(true)} unoptimized />
        )}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Tag category={item.category} />
          <span style={{ fontSize: 10, color: "var(--subtle)" }}>{item.source} · {timeAgo(item.publishedAt)}</span>
        </div>
        <h3 style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.35, color: "var(--text)", margin: 0,
          overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as any }}>
          {item.title}
        </h3>
      </div>
      <span style={{ fontSize: 16, fontWeight: 700, color: "var(--faint)", flexShrink: 0, lineHeight: 1 }}>
        {String(index + 1).padStart(2, "0")}
      </span>
    </a>
  );
}

// 4-col recent card
function RecentCard({ item }: { item: NewsItem }) {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);
  return (
    <a href={item.link} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{
        width: "100%", height: 160, borderRadius: 6, overflow: "hidden",
        position: "relative", background: getGradient(item.id), flexShrink: 0,
      }}>
        {item.image && !imgError && (
          <Image src={item.image} alt="" fill
            className="object-cover" style={{ transform: hovered ? "scale(1.04)" : "scale(1)", transition: "transform .4s" }}
            onError={() => setImgError(true)} unoptimized />
        )}
        <div style={{ position: "absolute", top: 8, left: 8 }}><Tag category={item.category} /></div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        <h3 style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.38, color: hovered ? "var(--accent2)" : "var(--text)", margin: 0, transition: "color .15s" }}>
          {item.title}
        </h3>
        <div style={{ fontSize: 10, color: "var(--subtle)" }}>
          <span style={{ color: "#555" }}>{item.source}</span> · {timeAgo(item.publishedAt)}
        </div>
      </div>
    </a>
  );
}

export default function DashboardClient({ user }: { user: any }) {
  const [items, setItems]       = useState<NewsItem[]>([]);
  const [loading, setLoading]   = useState(true);
  const [category, setCategory] = useState<Category | "all">("all");
  const [lang, setLang]         = useState<"all" | "pt" | "en">("all");
  const [refreshing, setRefreshing] = useState(false);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    const data: NewsItem[] = await fetch("/api/feeds").then(r => r.json());
    setItems(data);
    setLoading(false);
  }, []);

  useEffect(() => { fetchNews(); }, [fetchNews]);

  const handleRefresh = async () => { setRefreshing(true); await fetchNews(); setRefreshing(false); };

  const filtered = items
    .filter(i => category === "all" || i.category === category)
    .filter(i => lang === "all" || i.lang === lang);

  const [hero, f1, f2, f3, ...rest] = filtered;
  const featured = [f1, f2, f3].filter(Boolean);
  const listItems = rest.slice(0, 6);
  const recent = rest.slice(6);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--text)" }}>

      {/* ── TOP NAV ── */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "13px 32px", borderBottom: "0.5px solid var(--border)",
        background: "rgba(13,13,13,0.97)", position: "sticky", top: 0,
        zIndex: 100, backdropFilter: "blur(12px)",
      }}>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.5, color: "var(--text)", userSelect: "none" }}>
          TENDENC<span style={{ color: "var(--accent)" }}>.IA</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ display: "flex", gap: 3 }}>
            {(["pt","en","all"] as const).map(l => (
              <button key={l} onClick={() => setLang(l)} style={{
                fontSize: 11, padding: "5px 10px", borderRadius: 4,
                border: lang === l ? "0.5px solid var(--accent)" : "0.5px solid var(--border2)",
                color: lang === l ? "var(--accent)" : "var(--muted)",
                background: "transparent", cursor: "pointer", fontWeight: 500, letterSpacing: "0.3px",
              }}>{l.toUpperCase()}</button>
            ))}
          </div>
          <span style={{ width: 1, height: 16, background: "var(--border2)", margin: "0 4px" }} />
          <span style={{ fontSize: 12, color: "var(--muted)" }}>{user?.name}</span>
          <button onClick={() => signOut({ callbackUrl: "/login" })} style={{
            fontSize: 11, color: "var(--subtle)", background: "none",
            border: "0.5px solid var(--border2)", borderRadius: 4,
            cursor: "pointer", padding: "4px 10px",
          }}>SAIR</button>
        </div>
      </nav>

      {/* ── FILTER BAR ── */}
      <div style={{
        display: "flex", alignItems: "center", gap: 2,
        padding: "0 32px", borderBottom: "0.5px solid var(--border)",
        background: "var(--bg)", overflowX: "auto",
        position: "sticky", top: 45, zIndex: 99,
      }}>
        {CATEGORIES.map(c => {
          const active = category === c.value;
          const color = c.value !== "all" ? CATEGORY_CONFIG[c.value].color : "var(--accent)";
          return (
            <button key={c.value} onClick={() => setCategory(c.value)} style={{
              fontSize: 12, padding: "12px 16px", whiteSpace: "nowrap",
              background: "transparent", border: "none", cursor: "pointer",
              color: active ? color : "var(--muted)",
              borderBottom: active ? `2px solid ${color}` : "2px solid transparent",
              fontWeight: active ? 600 : 400, transition: "all .15s",
            }}>{c.label}</button>
          );
        })}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12, paddingLeft: 16 }}>
          <span style={{ fontSize: 11, color: "var(--faint)" }}>{filtered.length} novidades</span>
          <button onClick={handleRefresh} style={{
            fontSize: 11, color: "var(--accent)", background: "none", border: "none",
            cursor: "pointer", opacity: refreshing ? 0.5 : 1, padding: "12px 0",
          }}>{refreshing ? "↻ Atualizando…" : "↻ Atualizar"}</button>
        </div>
      </div>

      {/* ── TICKER ── */}
      {items.length > 0 && (
        <div style={{ background: "var(--accent)", padding: "7px 0", overflow: "hidden", whiteSpace: "nowrap" }}>
          <div style={{ display: "inline-flex", animation: "ticker 55s linear infinite" }}>
            {[...items.slice(0, 8), ...items.slice(0, 8)].map((item, i) => (
              <span key={i} style={{ fontSize: 11, fontWeight: 500, color: "#fff", letterSpacing: "0.3px", padding: "0 32px" }}>
                ✦ {item.title}
              </span>
            ))}
          </div>
        </div>
      )}
      <style>{`@keyframes ticker { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>

      {loading ? (
        <div style={{ padding: "100px 32px", textAlign: "center", color: "var(--subtle)", fontSize: 13 }}>
          Carregando feeds…
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ padding: "80px 32px", textAlign: "center", color: "var(--subtle)", fontSize: 13 }}>
          <div style={{ fontSize: 28, marginBottom: 12, opacity: 0.4 }}>◎</div>
          Nenhuma novidade encontrada nessa categoria.
        </div>
      ) : (
        <>
          {/* ── HERO ── */}
          {hero && <HeroCard item={hero} />}

          {/* ── FEATURED 3-COL ── */}
          {featured.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${featured.length}, 1fr)`, gap: 1, background: "var(--border)" }}>
              {featured.map(item => <OverlayCard key={item.id} item={item} />)}
            </div>
          )}

          {/* ── MIDDLE SECTION: list + highlight ── */}
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 40, padding: "40px 0", borderBottom: "0.5px solid var(--border)" }}>

              {/* List */}
              <div>
                <h2 style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.6px", textTransform: "uppercase", color: "var(--subtle)", marginBottom: 4 }}>
                  Mais novidades
                </h2>
                <div style={{ marginBottom: 16, height: 2, width: 32, background: "var(--accent)", borderRadius: 1 }} />
                {listItems.map((item, i) => <ListCard key={item.id} item={item} index={i} />)}
              </div>

              {/* Highlight card */}
              {rest[6] && (
                <div>
                  <h2 style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.6px", textTransform: "uppercase", color: "var(--subtle)", marginBottom: 4 }}>
                    Em destaque
                  </h2>
                  <div style={{ marginBottom: 16, height: 2, width: 32, background: "var(--accent)", borderRadius: 1 }} />
                  <OverlayCard item={rest[6]} />
                  {rest[7] && (
                    <div style={{ marginTop: 1 }}>
                      <OverlayCard item={rest[7]} />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ── RECENT POSTS 4-COL ── */}
            {recent.slice(2).length > 0 && (
              <div style={{ padding: "40px 0" }}>
                <h2 style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.6px", textTransform: "uppercase", color: "var(--subtle)", marginBottom: 4 }}>
                  Posts recentes
                </h2>
                <div style={{ marginBottom: 24, height: 2, width: 32, background: "var(--accent)", borderRadius: 1 }} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
                  {recent.slice(2).map(item => <RecentCard key={item.id} item={item} />)}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: "0.5px solid var(--border)", padding: "20px 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "var(--faint)", letterSpacing: -0.3 }}>
          TENDENC<span style={{ color: "rgba(255,85,51,0.4)" }}>.IA</span>
        </div>
        <div style={{ fontSize: 11, color: "var(--faint)" }}>Uso interno · Druid Creative</div>
        <div style={{ fontSize: 11, color: "var(--faint)" }}>{user?.name}</div>
      </footer>

    </div>
  );
}
