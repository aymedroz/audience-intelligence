import { CommentItem, ClassifiedComment } from "./types";

function detectSentiment(commentText: string): "positive" | "neutral" | "negative" {
  const text = commentText.toLowerCase();

  const positiveKeywords = [
    "love",
    "helpful",
    "amazing",
    "inspiring",
    "thank you",
    "needed this",
    "calmer",
    "focused",
    "great",
    "hopeful",
    "clicked",
    "clicking",
    "value as always",
    "opened my eyes",
    "feeling very hopeful",
    "everything started clicking",
  ];

  const negativeKeywords = [
    "confusing",
    "unclear",
    "too broad",
    "disagree",
    "not helpful",
    "vague",
    "tired",
    "burn out",
    "burned out",
    "frustrating",
    "shame",
    "nervous",
    "defective",
  ];

  if (negativeKeywords.some((word) => text.includes(word))) {
    return "negative";
  }

  if (positiveKeywords.some((word) => text.includes(word))) {
    return "positive";
  }

  return "neutral";
}

function detectCategory(
  commentText: string
): "praise" | "request" | "confusion" | "impact" | "criticism" | "question" {
  const text = commentText.toLowerCase();

  if (
    text.includes("would love") ||
    text.includes("can you") ||
    text.includes("please do more") ||
    text.includes("follow-up") ||
    text.includes("part 2") ||
    text.includes("make one for") ||
    text.includes("i want a version") ||
    text.includes("i want more") ||
    text.includes("please make")
  ) {
    return "request";
  }

  if (
    text.includes("don't understand") ||
    text.includes("do not understand") ||
    text.includes("confused") ||
    text.includes("unclear") ||
    text.includes("too broad") ||
    text.includes("how to actually") ||
    text.includes("not easy") ||
    text.includes("frustrating") ||
    text.includes("i got tired and nervous") ||
    text.includes("i thought i was defective")
  ) {
    return "confusion";
  }

  if (
    text.includes("helped me") ||
    text.includes("i started") ||
    text.includes("i finally") ||
    text.includes("i needed this") ||
    text.includes("made me feel") ||
    text.includes("because of this") ||
    text.includes("opened my eyes") ||
    text.includes("everything started clicking") ||
    text.includes("i'm feeling very hopeful") ||
    text.includes("this is real") ||
    text.includes("once i started")
  ) {
    return "impact";
  }

  if (
    text.includes("disagree") ||
    text.includes("clickbait") ||
    text.includes("not helpful") ||
    text.includes("too vague")
  ) {
    return "criticism";
  }

  if (text.includes("?")) {
    return "question";
  }

  return "praise";
}

function detectThemes(commentText: string): string[] {
  const text = commentText.toLowerCase();
  const themes: string[] = [];

  if (
    text.includes("ai") ||
    text.includes("tool") ||
    text.includes("workflow") ||
    text.includes("prompt")
  ) {
    themes.push("AI and tools");
  }

  if (
    text.includes("productivity") ||
    text.includes("routine") ||
    text.includes("workflow") ||
    text.includes("planning") ||
    text.includes("planning my week") ||
    text.includes("reset") ||
    text.includes("habit") ||
    text.includes("habits") ||
    text.includes("system") ||
    text.includes("systems") ||
    text.includes("checklists") ||
    text.includes("template")
  ) {
    themes.push("Productivity systems");
  }

  if (
    text.includes("deep work") ||
    text.includes("focus") ||
    text.includes("procrastinating") ||
    text.includes("procrastination") ||
    text.includes("distracted") ||
    text.includes("distractions")
  ) {
    themes.push("Deep work and focus");
  }

  if (
    text.includes("overwhelmed") ||
    text.includes("burnout") ||
    text.includes("burned out") ||
    text.includes("pressure") ||
    text.includes("nervous")
  ) {
    themes.push("Burnout and overwhelm");
  }

  if (
    text.includes("adhd") ||
    text.includes("scatterbrains") ||
    text.includes("scatterbrain") ||
    text.includes("couldn't focus") ||
    text.includes("could not focus")
  ) {
    themes.push("ADHD and attention challenges");
  }

  if (
    text.includes("lost") ||
    text.includes("purpose") ||
    text.includes("behind in life") ||
    text.includes("direction")
  ) {
    themes.push("Life direction");
  }

  if (
    text.includes("career") ||
    text.includes("work") ||
    text.includes("job") ||
    text.includes("business")
  ) {
    themes.push("Career growth");
  }

  if (
    text.includes("calmer") ||
    text.includes("needed this") ||
    text.includes("feel less lost") ||
    text.includes("hopeful") ||
    text.includes("compassion") ||
    text.includes("not beat myself up") ||
    text.includes("happy person")
  ) {
    themes.push("Emotional reassurance");
  }

  if (
    text.includes("scientific approach") ||
    text.includes("stem") ||
    text.includes("practical") ||
    text.includes("step by step")
  ) {
    themes.push("Practical frameworks");
  }

  if (themes.length === 0) {
    themes.push("General feedback");
  }

  return themes;
}

export function classifyComment(comment: CommentItem): ClassifiedComment {
  return {
    ...comment,
    sentiment: detectSentiment(comment.commentText),
    category: detectCategory(comment.commentText),
    themes: detectThemes(comment.commentText),
  };
}

export function classifyComments(comments: CommentItem[]): ClassifiedComment[] {
  return comments.map(classifyComment);
}