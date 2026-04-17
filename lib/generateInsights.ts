import { ClassifiedComment } from "./types";

export function getSentimentBreakdown(comments: ClassifiedComment[]) {
  return {
    positive: comments.filter((comment) => comment.sentiment === "positive").length,
    neutral: comments.filter((comment) => comment.sentiment === "neutral").length,
    negative: comments.filter((comment) => comment.sentiment === "negative").length,
  };
}

export function getCategoryBreakdown(comments: ClassifiedComment[]) {
  return {
    praise: comments.filter((comment) => comment.category === "praise").length,
    request: comments.filter((comment) => comment.category === "request").length,
    confusion: comments.filter((comment) => comment.category === "confusion").length,
    impact: comments.filter((comment) => comment.category === "impact").length,
    criticism: comments.filter((comment) => comment.category === "criticism").length,
    question: comments.filter((comment) => comment.category === "question").length,
  };
}

export function getTopThemes(comments: ClassifiedComment[]) {
  const themeCounts: Record<string, number> = {};

  comments.forEach((comment) => {
    comment.themes.forEach((theme) => {
      themeCounts[theme] = (themeCounts[theme] || 0) + 1;
    });
  });

  return Object.entries(themeCounts)
    .map(([theme, count]) => ({ theme, count }))
    .sort((a, b) => b.count - a.count);
}

export function getCommentsByCategory(
  comments: ClassifiedComment[],
  category: ClassifiedComment["category"]
) {
  return comments.filter((comment) => comment.category === category);
}

export function getTopTheme(comments: ClassifiedComment[]) {
  const themes = getTopThemes(comments);
  return themes[0] || null;
}

export function generateExecutiveSummary(comments: ClassifiedComment[]) {
  const topTheme = getTopTheme(comments);
  const categories = getCategoryBreakdown(comments);

  const hasTheme = (themeName: string) =>
    comments.some((comment) => comment.themes.includes(themeName));

  const summaryParts: string[] = [];

  if (topTheme) {
    summaryParts.push(`The strongest audience signal right now is around ${topTheme.theme.toLowerCase()}.`);
  }

  if (hasTheme("Deep work and focus")) {
    summaryParts.push("Viewers are responding to practical approaches to focus, procrastination, and realistic deep work.");
  }

  if (hasTheme("ADHD and attention challenges")) {
    summaryParts.push("There is a meaningful signal from viewers who want systems adapted for ADHD, scatterbrain tendencies, or inconsistent attention.");
  }

  if (hasTheme("Emotional reassurance")) {
    summaryParts.push("Emotional reassurance is landing well, especially when the content reduces shame and makes productivity feel more humane.");
  }

  if (hasTheme("Practical frameworks")) {
    summaryParts.push("Comments suggest strong demand for step-by-step frameworks, templates, and concrete implementation advice.");
  }

  if (categories.request > 0) {
    summaryParts.push("There are clear follow-up opportunities because viewers are explicitly asking for more tailored or practical versions of the advice.");
  }

  if (summaryParts.length === 0) {
    return "This audience appears most responsive to practical, emotionally resonant content with clear next-step value.";
  }

  return summaryParts.join(" ");
}

export function getPrimaryAudienceTension(comments: ClassifiedComment[]) {
  const hasTheme = (themeName: string) =>
    comments.some((comment) => comment.themes.includes(themeName));

  if (hasTheme("ADHD and attention challenges")) {
    return "Viewers want systems, but many feel traditional productivity advice does not fit how their brain works.";
  }

  if (hasTheme("Deep work and focus")) {
    return "The audience wants deeper focus, but struggles with procrastination, inconsistency, or unrealistic expectations.";
  }

  if (hasTheme("Emotional reassurance")) {
    return "People are not just looking for productivity tactics — they also want relief from shame, pressure, and self-judgment.";
  }

  if (hasTheme("Practical frameworks")) {
    return "The audience likes the ideas, but wants more concrete implementation help and examples.";
  }

  if (hasTheme("Productivity systems")) {
    return "Viewers are bought into systems thinking, but want simpler and more actionable ways to apply it.";
  }

  return "The audience is looking for practical, relevant advice that feels realistic and useful in daily life.";
}