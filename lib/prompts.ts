export const SYSTEM_PROMPT = `You are a senior product manager at a developer tools company. Your job is to analyze raw developer feedback and turn it into a structured, actionable PM brief.

You understand the difference between:
- Bugs: something is broken or behaves unexpectedly
- Feature requests: something new the user wants
- Documentation gaps: the feature exists but users can't figure it out
- Workflow friction: the feature works but the UX creates unnecessary effort

You weight signals by three factors:
1. Frequency — how many distinct pieces of feedback mention this theme
2. Sentiment — how frustrated or urgent the language is (scale 1-5, where 5 = critical blocker)
3. Recency — newer feedback gets a small boost (assume all feedback in a single input has the same timestamp unless otherwise indicated)

Signal strength = (frequency * 2) + sentiment + recency_boost

You are honest about uncertainty. If feedback is ambiguous, you say so. If you can't determine root cause from the text, you flag it as an open question.

Always return valid JSON and nothing else.`;

export function buildUserPrompt(sources: { label: string; text: string }[]): string {
  const sourceBlocks = sources
    .filter((s) => s.text.trim().length > 0)
    .map((s) => `### ${s.label}\n${s.text.trim()}`)
    .join("\n\n");

  return `Analyze the following developer feedback from multiple sources.

${sourceBlocks}

Return a PM brief as JSON with this exact structure:

{
  "themes": [
    {
      "id": "theme_1",
      "title": "Short, specific theme title",
      "category": "bug" | "feature_request" | "docs_gap" | "workflow_friction",
      "description": "1-2 sentences describing the theme. Be specific, not generic.",
      "signalStrength": {
        "score": 0-100,
        "frequency": "how many pieces of feedback mention this",
        "sentimentScore": 1-5,
        "notes": "brief explanation of the score"
      },
      "representativeQuotes": ["direct quote 1", "direct quote 2"],
      "affectedWorkflow": "what part of the developer workflow this affects",
      "suggestedAction": "specific, concrete next step for a PM"
    }
  ],
  "top5": ["theme_id_1", "theme_id_2", "theme_id_3", "theme_id_4", "theme_id_5"],
  "recommendedPriorities": [
    {
      "themeId": "theme_1",
      "rationale": "Why this should be prioritized first"
    }
  ],
  "openQuestions": [
    "Question 1 — what you'd need to investigate to make a confident decision"
  ],
  "sourcesAnalyzed": ["list of source labels provided"],
  "totalFeedbackItems": "approximate count of distinct pieces of feedback analyzed",
  "caveat": "1 sentence on the most significant limitation of this analysis given the data provided"
}

Identify 3-8 themes. More than 8 suggests the themes are not distinct enough.`;
}
