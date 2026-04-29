// AI Tool Router — Tool Database
// 18 real tools across 4 categories

const TOOLS = [
  // ===== 写作 =====
  {
    id: "claude-ai",
    name: "Claude",
    icon: "🤖",
    category: "writing",
    description: "Assistente AI avanzato per scrittura creativa, analisi, coding. Ottimo per documenti complessi e ragionamento strutturato.",
    url: "https://claude.ai",
    rating: 4.9,
    reviews: 85000,
    constraints: ["free", "no-code"],
    tags: ["writing", "coding", "analysis"]
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    icon: "💬",
    category: "writing",
    description: "Modello GPT leader per conversazione, scrittura, brainstorm. Versatile e aggiornato con web search.",
    url: "https://chat.openai.com",
    rating: 4.7,
    reviews: 120000,
    constraints: ["free", "no-code"],
    tags: ["writing", "creative", "general"]
  },
  {
    id: "notion-ai",
    name: "Notion AI",
    icon: "📝",
    category: "writing",
    description: "AI integrata in Notion per summe,写作, action items. Perfetta per team e documentazione.",
    url: "https://notion.so",
    rating: 4.5,
    reviews: 42000,
    constraints: ["free"],
    tags: ["writing", "productivity", "docs"]
  },
  {
    id: "grammarly-go",
    name: "Grammarly",
    icon: "✏️",
    category: "writing",
    description: "Correzione grammatica e stile in tempo reale per inglese. supporto tone detection e plagiarism check.",
    url: "https://grammarly.com",
    rating: 4.6,
    reviews: 95000,
    constraints: ["free", "no-code"],
    tags: ["writing", "editing", "english"]
  },

  // ===== 代码 =====
  {
    id: "cursor",
    name: "Cursor",
    icon: "🖥️",
    category: "coding",
    description: "IDE AI-first costruito su VS Code. Autocomplete, diff contestuali, agent mode. Ottimo per pair programming.",
    url: "https://cursor.com",
    rating: 4.8,
    reviews: 31000,
    constraints: ["free"],
    tags: ["coding", "ide", "autocomplete"]
  },
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    icon: "⚡",
    category: "coding",
    description: "Autocomplete AI per VS Code e JetBrains. Supporta 50+ linguaggi, inline comments-to-code.",
    url: "https://github.com/features/copilot",
    rating: 4.7,
    reviews: 78000,
    constraints: [],
    tags: ["coding", "autocomplete", "ide"]
  },
  {
    id: "windsurf",
    name: "Windsurf",
    icon: "🌊",
    category: "coding",
    description: "IDE AI con agent separati per diversi task. Flow context per capire codebase completo.",
    url: "https://codeium.com/windsurf",
    rating: 4.6,
    reviews: 15000,
    constraints: ["free"],
    tags: ["coding", "agent", "ide"]
  },
  {
    id: "replit-agent",
    name: "Replit Agent",
    icon: "🚀",
    category: "coding",
    description: "Agent AI che costruisce app intere da prompt in linguaggio naturale. Ideale per prototipi rapidi.",
    url: "https://replit.com",
    rating: 4.4,
    reviews: 22000,
    constraints: ["no-code"],
    tags: ["coding", "agent", "prototype"]
  },
  {
    id: "lovable",
    name: "Lovable",
    icon: "💻",
    category: "coding",
    description: "Costruisci app full-stack da descrizione in linguaggio naturale. Genera frontend + backend + deploy.",
    url: "https://lovable.dev",
    rating: 4.5,
    reviews: 11000,
    constraints: ["no-code"],
    tags: ["coding", "prototype", "fullstack"]
  },

  // ===== 分析 =====
  {
    id: "perplexity",
    name: "Perplexity",
    icon: "🔍",
    category: "analysis",
    description: "AI search engine con citazioni inline. Risponde con fonti reali, ideale per research e fact-checking.",
    url: "https://perplexity.ai",
    rating: 4.8,
    reviews: 68000,
    constraints: ["free", "no-code"],
    tags: ["analysis", "research", "search"]
  },
  {
    id: "claude-sonnet",
    name: "Claude Sonnet",
    icon: "🧠",
    category: "analysis",
    description: "Modello ottimizzato per analisi dati, documenti lunghi, task complessi. 200K token context window.",
    url: "https://claude.ai",
    rating: 4.9,
    reviews: 55000,
    constraints: ["no-code"],
    tags: ["analysis", "data", "documents"]
  },
  {
    id: "gamma",
    name: "Gamma",
    icon: "📊",
    category: "analysis",
    description: "Genera presentazioni e report strutturati da outline o testo. Design professionale automatico.",
    url: "https://gamma.app",
    rating: 4.5,
    reviews: 38000,
    constraints: ["free", "no-code"],
    tags: ["analysis", "presentation", "reports"]
  },

  // ===== 创意 =====
  {
    id: "midjourney",
    name: "Midjourney",
    icon: "🎨",
    category: "creative",
    description: "Generatore immagini AI di altissima qualità. Style versatile, ideal per concept art e marketing.",
    url: "https://midjourney.com",
    rating: 4.7,
    reviews: 92000,
    constraints: [],
    tags: ["creative", "images", "art"]
  },
  {
    id: "runway",
    name: "Runway",
    icon: "🎬",
    category: "creative",
    description: "Piattaforma video AI: generazione, editing, rotoscoping. Gen-2 per video da prompt.",
    url: "https://runwayml.com",
    rating: 4.6,
    reviews: 43000,
    constraints: ["free"],
    tags: ["creative", "video", "editing"]
  },
  {
    id: "suno",
    name: "Suno",
    icon: "🎵",
    category: "creative",
    description: "Genera musica e song completi da descrizione testuale. Voce, strumenti, stile in pochi secondi.",
    url: "https://suno.ai",
    rating: 4.7,
    reviews: 57000,
    constraints: ["free", "no-code"],
    tags: ["creative", "music", "audio"]
  },
  {
    id: "leiapix",
    name: "LeiaPix",
    icon: "🖼️",
    category: "creative",
    description: "Converte immagini 2D in animazioni 3D depth-effect. Effetto Parallax per social media.",
    url: "https://home.leiapix.com",
    rating: 4.4,
    reviews: 29000,
    constraints: ["free", "no-code"],
    tags: ["creative", "images", "animation"]
  },
  {
    id: "ideogram",
    name: "Ideogram",
    icon: "✍️",
    category: "creative",
    description: "Generatore immagini AI con forte capacità text-in-image. Logo, poster, design con testo leggibile.",
    url: "https://ideogram.ai",
    rating: 4.6,
    reviews: 25000,
    constraints: ["free"],
    tags: ["creative", "images", "text"]
  },
  {
    id: "tome",
    name: "Tome",
    icon: "📖",
    category: "creative",
    description: "Crea narrative interattive e presentazioni storytelling-driven. Immagini AI generate automaticamente.",
    url: "https://tome.art",
    rating: 4.5,
    reviews: 17000,
    constraints: ["free", "no-code"],
    tags: ["creative", "storytelling", "slides"]
  }
];

// Routing logic
function routeTool(category, constraints) {
  let filtered = TOOLS.filter(t => t.category === category);
  
  if (constraints.includes("no-code")) {
    filtered = filtered.filter(t => t.constraints.includes("no-code") || !t.constraints.length);
  }
  
  if (constraints.includes("free")) {
    filtered = filtered.filter(t => t.constraints.includes("free"));
  }
  
  // Sort by rating
  filtered.sort((a, b) => b.rating - a.rating);
  
  // Fallback: if no match, return top rated of category
  if (filtered.length === 0) {
    filtered = TOOLS.filter(t => t.category === category)
                    .sort((a, b) => b.rating - a.rating);
  }
  
  return filtered[0];
}

function getToolsByCategory(cat) {
  return TOOLS.filter(t => t.category === cat);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? '½' : '';
  return '★'.repeat(full) + half;
}