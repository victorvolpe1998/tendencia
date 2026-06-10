"use client";

import { useState, useEffect, useCallback } from "react";
import { signOut } from "next-auth/react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { PLATFORM_CONFIG, type Platform } from "@/lib/feeds";
import type { NewsItem } from "@/app/api/feeds/route";

const PLATFORMS: { value: Platform | "all"; label: string; icon: string }[] = [
  { value: "all", label: "Todos", icon: "🌐" },
  { value: "meta", label: "Meta", icon: "🔵" },
  { value: "tiktok", label: "TikTok", icon: "🎵" },
  { value: "linkedin", label: "LinkedIn", icon: "💼" },
  { value: "x", label: "X / Twitter", icon: "✖" },
  { value: "google", label: "Google / YouTube", icon: "▶" },
  { value: "geral", label: "Geral", icon: "📢" },
];

export default function DashboardClient({ user }: { user: any }) {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [platform, setPlatform] = useState<Platform | "all">("all");
  const [lang, setLang] = useState<"all" | "pt" | "en">("all");

  const fetchNews = useCallback(async () => {
    setLoading(true);
    const url = platform === "all" ? "/api/feeds" : `/api/feeds?platform=${platform}`;
    const res = await fetch(url);
    const data: NewsItem[] = await res.json();
    setItems(data);
    setLoading(false);
  }, [platform]);

  useEffect(() => { fetchNews(); }, [fetchNews]);

  const filtered = lang === "all" ? items : items.filter((i) => i.lang === lang);

  const today = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 bg-[#0a0a0a]/95 backdrop-blur z-10">
        <div>
          <h1 className="text-2xl font-black tracking-tighter">
            TENDENC<span className="text-purple-500">.IA</span>
          </h1>
          <p className="text-xs text-gray-500 capitalize">{today}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400">{user?.name}</span>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="text-xs text-gray-500 hover:text-white transition-colors"
          >
            Sair
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {PLATFORMS.map((p) => (
            <button
              key={p.value}
              onClick={() => setPlatform(p.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                platform === p.value
                  ? "bg-purple-600 text-white"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              {p.icon} {p.label}
            </button>
          ))}
          <div className="ml-auto flex gap-2">
            {(["all", "pt", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  lang === l ? "bg-purple-600 text-white" : "bg-white/10 text-gray-400 hover:bg-white/20"
                }`}
              >
                {l === "all" ? "🌐 Todos" : l === "pt" ? "🇧🇷 PT" : "🇺🇸 EN"}
              </button>
            ))}
          </div>
        </div>

        {/* Count + refresh */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            {loading ? "Carregando..." : `${filtered.length} novidades encontradas`}
          </p>
          <button
            onClick={fetchNews}
            className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
          >
            ↻ Atualizar
          </button>
        </div>

        {/* News Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="bg-white/5 rounded-xl p-5 animate-pulse h-48" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => {
              const cfg = PLATFORM_CONFIG[item.platform];
              return (
                <a
                  key={item.id}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/40 rounded-xl p-5 flex flex-col gap-3 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full text-white ${cfg.color}`}>
                      {cfg.icon} {cfg.label}
                    </span>
                    <span className="text-xs text-gray-500">
                      {item.lang === "pt" ? "🇧🇷" : "🇺🇸"}
                    </span>
                  </div>
                  <h2 className="font-semibold text-sm leading-snug group-hover:text-purple-300 transition-colors line-clamp-3">
                    {item.title}
                  </h2>
                  {item.summary && (
                    <p className="text-xs text-gray-400 line-clamp-2">{item.summary}</p>
                  )}
                  <div className="mt-auto flex items-center justify-between pt-2 border-t border-white/5">
                    <span className="text-xs text-gray-500">{item.source}</span>
                    <span className="text-xs text-gray-600">
                      {formatDistanceToNow(new Date(item.publishedAt), { addSuffix: true, locale: ptBR })}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
