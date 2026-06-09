"use client";

import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Source {
  id: string;
  label: string;
  placeholder: string;
  text: string;
}

interface SignalStrength {
  score: number;
  frequency: string;
  sentimentScore: number;
  notes: string;
}

interface Theme {
  id: string;
  title: string;
  category: "bug" | "feature_request" | "docs_gap" | "workflow_friction";
  description: string;
  signalStrength: SignalStrength;
  representativeQuotes: string[];
  affectedWorkflow: string;
  suggestedAction: string;
}

interface Priority {
  themeId: string;
  rationale: string;
}

interface Brief {
  themes: Theme[];
  top5: string[];
  recommendedPriorities: Priority[];
  openQuestions: string[];
  sourcesAnalyzed: string[];
  totalFeedbackItems: string;
  caveat: string;
}

// ─── Category config ──────────────────────────────────────────────────────────

const CATEGORY_CONFIG = {
  bug: {
    label: "Bug",
    color: "text-rose-400",
    bg: "bg-rose-950/40",
    border: "border-rose-800/50",
    dot: "bg-rose-400",
  },
  feature_request: {
    label: "Feature Request",
    color: "text-violet-400",
    bg: "bg-violet-950/40",
    border: "border-violet-800/50",
    dot: "bg-violet-400",
  },
  docs_gap: {
    label: "Docs Gap",
    color: "text-amber-400",
    bg: "bg-amber-950/40",
    border: "border-amber-800/50",
    dot: "bg-amber-400",
  },
  workflow_friction: {
    label: "Workflow Friction",
    color: "text-sky-400",
    bg: "bg-sky-950/40",
    border: "border-sky-800/50",
    dot: "bg-sky-400",
  },
};

// ─── Default sources ──────────────────────────────────────────────────────────

const DEFAULT_SOURCES: Source[] = [
  {
    id: "github",
    label: "GitHub Issues",
    placeholder:
      "Paste GitHub issue text here — titles, bodies, or exported issue lists...",
    text: "",
  },
  {
    id: "discord",
    label: "Discord / Slack",
    placeholder:
      "Paste Discord threads or Slack messages here...",
    text: "",
  },
  {
    id: "support",
    label: "Support Tickets",
    placeholder:
      "Paste support ticket descriptions or transcripts here...",
    text: "",
  },
  {
    id: "docs",
    label: "Docs Comments",
    placeholder:
      "Paste documentation comments, feedback widgets, or user surveys here...",
    text: "",
  },
];

// ─── Signal bar ───────────────────────────────────────────────────────────────

const SignalBar = ({ score }: { score: number }) => {
  const pct = Math.min(100, Math.max(0, score));
  const color =
    pct >= 70 ? "bg-rose-500" : pct >= 40 ? "bg-amber-500" : "bg-emerald-500";

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-mono text-gray-400 w-6 text-right">{score}</span>
    </div>
  );
};

// ─── Theme card ───────────────────────────────────────────────────────────────

const ThemeCard = ({
  theme,
  rank,
  isTop5,
}: {
  theme: Theme;
  rank: number;
  isTop5: boolean;
}) => {
  const [expanded, setExpanded] = useState(false);
  const cfg = CATEGORY_CONFIG[theme.category];

  return (
    <div
      className={`rounded-xl border p-4 cursor-pointer transition-all duration-200 ${
        isTop5
          ? "border-white/15 bg-white/5 hover:bg-white/[0.07]"
          : "border-white/5 bg-white/[0.02] hover:bg-white/[0.04]"
      }`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start gap-3">
        <span className="text-gray-600 text-xs font-mono mt-0.5 w-5 flex-shrink-0">
          {String(rank).padStart(2, "0")}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-gray-100 text-sm">
                {theme.title}
              </span>
              {isTop5 && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-600/30">
                  TOP 5
                </span>
              )}
            </div>
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full border flex-shrink-0 ${cfg.color} ${cfg.bg} ${cfg.border}`}
            >
              {cfg.label}
            </span>
          </div>

          <p className="text-sm text-gray-400 leading-relaxed mb-3">
            {theme.description}
          </p>

          <div className="mb-2">
            <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">
              Signal strength
            </p>
            <SignalBar score={theme.signalStrength.score} />
            <p className="text-[10px] text-gray-600 mt-1">
              {theme.signalStrength.notes}
            </p>
          </div>

          {expanded && (
            <div className="mt-3 space-y-3 border-t border-white/5 pt-3">
              {theme.representativeQuotes.length > 0 && (
                <div>
                  <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-2">
                    Representative quotes
                  </p>
                  <ul className="space-y-1">
                    {theme.representativeQuotes.map((q, i) => (
                      <li
                        key={i}
                        className="text-xs text-gray-400 italic border-l-2 border-white/10 pl-3"
                      >
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">
                  Affected workflow
                </p>
                <p className="text-xs text-gray-400">{theme.affectedWorkflow}</p>
              </div>

              <div className="p-3 rounded-lg bg-violet-950/30 border border-violet-800/30">
                <p className="text-[10px] text-violet-400 uppercase tracking-wider mb-1">
                  Suggested action
                </p>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {theme.suggestedAction}
                </p>
              </div>
            </div>
          )}
        </div>

        <span
          className={`text-gray-600 text-xs mt-0.5 flex-shrink-0 transition-transform ${
            expanded ? "rotate-180" : ""
          }`}
        >
          ▾
        </span>
      </div>
    </div>
  );
};

// ─── Main page ────────────────────────────────────────────────────────────────

export default function Home() {
  const [sources, setSources] = useState<Source[]>(DEFAULT_SOURCES);
  const [loading, setLoading] = useState(false);
  const [brief, setBrief] = useState<Brief | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("github");

  const updateSource = (id: string, text: string) => {
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, text } : s))
    );
  };

  const totalChars = sources.reduce((acc, s) => acc + s.text.length, 0);
  const filledSources = sources.filter((s) => s.text.trim().length > 0);

  const analyze = async () => {
    if (filledSources.length === 0) return;
    setLoading(true);
    setError(null);
    setBrief(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sources: filledSources.map((s) => ({
            label: s.label,
            text: s.text,
          })),
        }),
      });

      if (!res.ok) {
        const errData = (await res.json()) as { error?: string };
        throw new Error(errData.error ?? `Request failed: ${res.status}`);
      }

      const data = (await res.json()) as Brief;
      setBrief(data);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Analysis failed. Try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setBrief(null);
    setError(null);
    setSources(DEFAULT_SOURCES);
  };

  const top5Set = new Set(brief?.top5 ?? []);
  const sortedThemes = brief
    ? [...brief.themes].sort(
        (a, b) => b.signalStrength.score - a.signalStrength.score
      )
    : [];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-gray-100">
      {/* Header */}
      <header className="border-b border-white/5 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="font-semibold text-gray-100 text-base">
              Developer Feedback Agent
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Ingest feedback. Cluster themes. Get a PM brief.
            </p>
          </div>
          {brief && (
            <button
              onClick={reset}
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors border border-white/10 px-3 py-1.5 rounded-lg"
            >
              New analysis
            </button>
          )}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Input panel */}
        {!brief && (
          <>
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-100 mb-1">
                Add feedback sources
              </h2>
              <p className="text-sm text-gray-500">
                Paste raw text from any source. The agent handles structure.
                Fill as many or as few as you have.
              </p>
            </div>

            {/* Source tabs */}
            <div className="flex gap-1 mb-4 border-b border-white/5 pb-0">
              {sources.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveTab(s.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-t-lg transition-colors ${
                    activeTab === s.id
                      ? "text-gray-100 bg-white/5 border border-b-transparent border-white/10"
                      : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {s.label}
                  {s.text.trim() && (
                    <span className="ml-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  )}
                </button>
              ))}
            </div>

            {/* Active source textarea */}
            {sources
              .filter((s) => s.id === activeTab)
              .map((s) => (
                <div key={s.id} className="mb-6">
                  <textarea
                    value={s.text}
                    onChange={(e) => updateSource(s.id, e.target.value)}
                    placeholder={s.placeholder}
                    className="w-full h-56 rounded-xl p-4 text-sm leading-relaxed font-mono bg-white/[0.03] border border-white/10 text-gray-300 placeholder:text-gray-700 focus:outline-none focus:ring-1 focus:ring-white/20 resize-none"
                  />
                  <p className="text-xs text-gray-700 mt-1 text-right">
                    {s.text.length.toLocaleString()} chars
                  </p>
                </div>
              ))}

            {/* Status and analyze */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">
                  {filledSources.length} source
                  {filledSources.length !== 1 ? "s" : ""} with content ·{" "}
                  {totalChars.toLocaleString()} total chars
                </p>
                {filledSources.length > 0 && (
                  <p className="text-xs text-gray-700 mt-0.5">
                    {filledSources.map((s) => s.label).join(", ")}
                  </p>
                )}
              </div>
              <button
                onClick={analyze}
                disabled={loading || filledSources.length === 0}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-white text-black hover:bg-gray-100 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                {loading ? "Analyzing..." : "Generate PM Brief"}
              </button>
            </div>
          </>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce"
                  style={{ animationDelay: `${i * 0.12}s` }}
                />
              ))}
            </div>
            <p className="text-sm text-gray-500">
              Clustering themes and scoring signals...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-rose-800/50 bg-rose-950/30 p-5 mt-6">
            <p className="text-rose-400 text-sm font-medium mb-1">
              Analysis failed
            </p>
            <p className="text-rose-400/60 text-xs">{error}</p>
            <button
              onClick={reset}
              className="mt-3 text-xs text-rose-400 hover:text-rose-300 underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Brief output */}
        {brief && (
          <div className="space-y-8">
            {/* Meta */}
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                <span>
                  <span className="text-gray-600">Sources: </span>
                  {brief.sourcesAnalyzed.join(", ")}
                </span>
                <span>
                  <span className="text-gray-600">Feedback items: </span>
                  {brief.totalFeedbackItems}
                </span>
                <span>
                  <span className="text-gray-600">Themes identified: </span>
                  {brief.themes.length}
                </span>
              </div>
              {brief.caveat && (
                <p className="text-xs text-amber-400/70 mt-3 flex gap-2">
                  <span className="flex-shrink-0">⚠</span>
                  {brief.caveat}
                </p>
              )}
            </div>

            {/* Category legend */}
            <div className="flex flex-wrap gap-2">
              {(
                Object.entries(CATEGORY_CONFIG) as [
                  keyof typeof CATEGORY_CONFIG,
                  (typeof CATEGORY_CONFIG)[keyof typeof CATEGORY_CONFIG]
                ][]
              ).map(([key, cfg]) => (
                <div
                  key={key}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs ${cfg.color} ${cfg.bg} ${cfg.border}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}
                  />
                  {cfg.label}
                </div>
              ))}
            </div>

            {/* Themes */}
            <div>
              <h2 className="text-base font-semibold text-gray-100 mb-1">
                Themes
              </h2>
              <p className="text-xs text-gray-500 mb-4">
                Sorted by signal strength. Click to expand reasoning and quotes.
              </p>
              <div className="space-y-2">
                {sortedThemes.map((theme, i) => (
                  <ThemeCard
                    key={theme.id}
                    theme={theme}
                    rank={i + 1}
                    isTop5={top5Set.has(theme.id)}
                  />
                ))}
              </div>
            </div>

            {/* Priorities */}
            {brief.recommendedPriorities.length > 0 && (
              <div>
                <h2 className="text-base font-semibold text-gray-100 mb-4">
                  Recommended priorities
                </h2>
                <div className="space-y-3">
                  {brief.recommendedPriorities.map((p, i) => {
                    const theme = brief.themes.find((t) => t.id === p.themeId);
                    return (
                      <div
                        key={p.themeId}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex gap-4"
                      >
                        <span className="w-6 h-6 rounded-full bg-white/10 text-gray-300 text-xs font-bold flex items-center justify-center flex-shrink-0">
                          {i + 1}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-gray-200">
                            {theme?.title ?? p.themeId}
                          </p>
                          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                            {p.rationale}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Open questions */}
            {brief.openQuestions.length > 0 && (
              <div>
                <h2 className="text-base font-semibold text-gray-100 mb-3">
                  Open questions
                </h2>
                <p className="text-xs text-gray-500 mb-3">
                  Investigate these before committing to a roadmap.
                </p>
                <ul className="space-y-2">
                  {brief.openQuestions.map((q, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm text-gray-400 leading-relaxed"
                    >
                      <span className="text-gray-600 flex-shrink-0 mt-0.5">
                        {i + 1}.
                      </span>
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
