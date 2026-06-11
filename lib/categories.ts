export type Category = "atualizacao" | "tendencia" | "campanha" | "algoritmo" | "dados" | "gaming" | "geral";

export const CATEGORY_CONFIG: Record<Category, { label: string; color: string; bg: string; border: string }> = {
  atualizacao: { label: "Atualização",     color: "#5BA8E0", bg: "rgba(59,139,212,0.14)",  border: "rgba(59,139,212,0.30)"  },
  tendencia:   { label: "Tendência",       color: "#BB79F2", bg: "rgba(155,89,182,0.14)", border: "rgba(155,89,182,0.30)"  },
  campanha:    { label: "Campanha",        color: "#FF7755", bg: "rgba(255,85,51,0.14)",  border: "rgba(255,85,51,0.30)"   },
  algoritmo:   { label: "Algoritmo",       color: "#F5B83A", bg: "rgba(243,156,18,0.14)", border: "rgba(243,156,18,0.30)"  },
  dados:       { label: "Dados & Research",color: "#4DD990", bg: "rgba(39,174,96,0.14)",  border: "rgba(39,174,96,0.30)"   },
  gaming:      { label: "Gaming",          color: "#A78BFA", bg: "rgba(139,92,246,0.14)", border: "rgba(139,92,246,0.30)"  },
  geral:       { label: "Geral",           color: "#9E9A94", bg: "rgba(255,255,255,0.07)",border: "rgba(255,255,255,0.12)" },
};

const RULES: { category: Category; keywords: string[] }[] = [
  {
    category: "atualizacao",
    keywords: [
      "atualização", "novo recurso", "lança", "lançamento", "novidade",
      "update", "feature", "launch", "announces", "rolls out", "introduces",
      "released", "new tool", "nova ferramenta", "agora permite", "now lets",
    ],
  },
  {
    category: "tendencia",
    keywords: [
      "tendência", "viral", "trend", "trending", "popular", "crescendo",
      "growing", "boom", "explodiu", "exploding", "hype", "em alta",
      "rise of", "ascensão", "domina", "dominating",
    ],
  },
  {
    category: "campanha",
    keywords: [
      "campanha", "anúncio", "comercial", "publicidade", "propaganda",
      "ad", "campaign", "spot", "creative", "brand", "marca",
      "peça publicitária", "filme publicitário", "ad campaign",
    ],
  },
  {
    category: "algoritmo",
    keywords: [
      "algoritmo", "alcance", "feed", "ranking", "impressões",
      "algorithm", "reach", "engagement", "impressions", "organic",
      "orgânico", "distribuição", "distribution", "visibility", "visibilidade",
    ],
  },
  {
    category: "gaming",
    keywords: [
      // marketing/negócios — nunca lançamentos de jogos
      "esports", "e-sports", "esport",
      "streamer", "streaming brand", "twitch sponsor", "twitch partner",
      "gaming sponsor", "gaming sponsorship", "patrocínio gaming", "patrocínio esports",
      "gaming campaign", "campanha gaming", "gaming marketing", "marketing gaming",
      "in-game ad", "in-game advertising", "gaming influencer", "influencer gamer",
      "brand activation gaming", "gaming brand", "gaming audience",
      "gaming creator", "content creator gaming", "gaming partnership",
    ],
  },
  {
    category: "dados",
    keywords: [
      "relatório", "pesquisa", "estudo", "dados", "estatística", "levantamento",
      "report", "study", "research", "survey", "statistics", "data",
      "números", "numbers", "percentage", "porcentagem", "benchmark",
    ],
  },
];

export function classifyItem(title: string, summary: string): Category {
  const text = `${title} ${summary}`.toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some((kw) => text.includes(kw))) {
      return rule.category;
    }
  }
  return "geral";
}
