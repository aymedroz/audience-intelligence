import { ClassifiedComment } from "./types";

export type StrategyMemo = {
  whatViewersWant: string[];
  whatResonates: string[];
  whatIsMissing: string[];
  nextContentBets: string[];
  packagingTests: string[];
  brandSignalsToProtect: string[];
};

export function generateStrategyMemo(comments: ClassifiedComment[]): StrategyMemo {
  const hasAIInterest = comments.some((comment) =>
    comment.themes.includes("AI and tools")
  );

  const hasProductivityInterest = comments.some((comment) =>
    comment.themes.includes("Productivity systems")
  );

  const hasLifeDirectionInterest = comments.some((comment) =>
    comment.themes.includes("Life direction")
  );

  const hasCareerInterest = comments.some((comment) =>
    comment.themes.includes("Career growth")
  );

  const hasDeepWorkInterest = comments.some((comment) =>
    comment.themes.includes("Deep work and focus")
  );

  const hasADHDSignals = comments.some((comment) =>
    comment.themes.includes("ADHD and attention challenges")
  );

  const hasEmotionalReassuranceInterest = comments.some((comment) =>
    comment.themes.includes("Emotional reassurance")
  );

  const hasPracticalFrameworkInterest = comments.some((comment) =>
    comment.themes.includes("Practical frameworks")
  );

  return {
    whatViewersWant: [
      hasAIInterest
        ? "More practical, step-by-step AI workflow content."
        : "More practical tool-based content.",
      hasProductivityInterest
        ? "Reset-style productivity systems with concrete examples."
        : "More actionable productivity advice.",
      hasDeepWorkInterest
        ? "More realistic deep work systems that feel achievable in everyday life."
        : "More focus-friendly frameworks.",
      hasADHDSignals
        ? "More content adapted for ADHD, scatterbrain tendencies, and inconsistent attention."
        : "More specific advice for different cognitive styles.",
    ],

    whatResonates: [
      "Emotionally supportive videos that reduce shame, overwhelm, and self-judgment.",
      "Practical systems content that viewers can immediately apply to real life.",
      "Compassionate framing that makes ambition feel sustainable rather than punishing.",
      hasDeepWorkInterest
        ? "Realistic focus expectations rather than perfectionist productivity ideals."
        : "Concrete frameworks that balance inspiration with practicality.",
    ],

    whatIsMissing: [
      "More step-by-step breakdowns instead of broad conceptual advice.",
      "Clearer templates, systems, and examples viewers can copy or adapt.",
      hasADHDSignals
        ? "A more explicit answer to how systems should work for people with ADHD or attention struggles."
        : "More tailored versions of broad productivity advice.",
      hasCareerInterest || hasLifeDirectionInterest
        ? "More direct content for viewers navigating uncertainty, comparison, or feeling behind."
        : "More niche variants of broad self-improvement topics.",
    ],

    nextContentBets: [
      hasAIInterest
        ? "Publish a practical AI workflow video showing Ali’s real system."
        : "Publish a more tactical systems implementation video.",
      hasDeepWorkInterest
        ? "Create a realistic deep work video designed for distracted or overwhelmed viewers."
        : "Create a deeper implementation-focused focus video.",
      hasADHDSignals
        ? "Make a systems-for-scatterbrains or ADHD-friendly productivity video."
        : "Make a softer, more humane productivity follow-up.",
      hasLifeDirectionInterest || hasCareerInterest
        ? "Develop a video for viewers who feel behind in life or career."
        : "Create a more emotionally resonant follow-up to a systems topic.",
    ],

    packagingTests: [
      "Use more concrete, outcome-driven titles instead of broad conceptual framing.",
      "Test emotionally direct hooks for viewers who feel overwhelmed, behind, or discouraged.",
      "Use thumbnail and title language that signals clarity, compassion, and real-life practicality.",
      hasADHDSignals
        ? "Test language that explicitly acknowledges attention struggles and non-linear productivity."
        : "Test more audience-language-driven framing.",
    ],

    brandSignalsToProtect: [
      "Maintain the emotionally supportive tone that makes viewers feel understood rather than judged.",
      "Balance ambition with realism so the content feels encouraging instead of overwhelming.",
      "Keep practical usefulness at the center of the content promise.",
      "Preserve Ali’s ability to make self-improvement feel thoughtful, humane, and intellectually grounded.",
    ],
  };
}