import { ClassifiedComment } from "./types";

export type Opportunity = {
  idea: string;
  whyItMatters: string;
  titleDirections: string[];
  hookDirections: string[];
};

export function generateOpportunities(comments: ClassifiedComment[]): Opportunity[] {
  const opportunities: Opportunity[] = [];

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

  if (hasAIInterest) {
    opportunities.push({
      idea: "A practical video breaking down Ali’s real AI workflow",
      whyItMatters:
        "Multiple comments ask for more concrete, step-by-step AI content rather than broad inspiration.",
      titleDirections: [
        "My Exact AI Workflow for Planning, Writing, and Productivity",
        "The 5 AI Tools I Actually Use Every Week",
        "How I Use AI to Run My Life Without Burning Out",
      ],
      hookDirections: [
        "People keep asking what the real workflow looks like, so here it is.",
        "This is the behind-the-scenes AI system I actually use week to week.",
      ],
    });
  }

  if (hasProductivityInterest && hasPracticalFrameworkInterest) {
    opportunities.push({
      idea: "A more tactical systems video with templates, examples, and real implementation",
      whyItMatters:
        "Viewers are not just inspired by systems content — they want concrete ways to apply it immediately.",
      titleDirections: [
        "My Productivity System, Step by Step",
        "The Weekly System I Use to Stay on Track",
        "How to Build a System That Actually Works in Real Life",
      ],
      hookDirections: [
        "If systems sound good in theory but hard in practice, this is where to start.",
        "Here’s how I’d actually build this into a week without overcomplicating it.",
      ],
    });
  }

  if (hasDeepWorkInterest) {
    opportunities.push({
      idea: "A deep work video focused on realistic focus systems instead of perfection",
      whyItMatters:
        "The comments show strong demand for compassionate, practical approaches to focus and procrastination.",
      titleDirections: [
        "How to Actually Do Deep Work Without Burning Out",
        "My Real Deep Work System for Distracted Brains",
        "Deep Work, But Realistic",
      ],
      hookDirections: [
        "You do not need eight perfect hours of focus. You need a system that actually fits your brain.",
        "If deep work has always felt intimidating, this is the simpler version I’d start with.",
      ],
    });
  }

  if (hasADHDSignals) {
    opportunities.push({
      idea: "A systems-for-scatterbrains video tailored to ADHD and attention challenges",
      whyItMatters:
        "Several comments suggest viewers want a version of Ali’s systems thinking adapted for people who struggle with focus consistency.",
      titleDirections: [
        "Productivity Systems for ADHD Brains",
        "How to Build Systems When You Struggle to Focus",
        "A Gentler Productivity System for Scatterbrains",
      ],
      hookDirections: [
        "A lot of people do not need stricter systems — they need kinder ones that actually work for their brain.",
        "If traditional productivity advice makes you feel broken, this version is for you.",
      ],
    });
  }

  if (hasLifeDirectionInterest || hasCareerInterest) {
    opportunities.push({
      idea: "A more specific video for viewers who feel behind in career or life direction",
      whyItMatters:
        "The comments show strong emotional resonance around feeling lost or behind, especially when tied to work and life direction.",
      titleDirections: [
        "How to Stop Feeling Behind in Your Career",
        "Feeling Lost in Life? Start Here",
        "What to Do When You Have No Idea What You’re Doing With Your Life",
      ],
      hookDirections: [
        "A lot of people do not need more motivation — they need a clearer starting point.",
        "If you feel behind compared to everyone else, this video is for you.",
      ],
    });
  }

  if (hasEmotionalReassuranceInterest) {
    opportunities.push({
      idea: "A softer productivity video centered on compassion, not pressure",
      whyItMatters:
        "A meaningful subset of comments respond most strongly when productivity advice feels humane, forgiving, and emotionally grounding.",
      titleDirections: [
        "You Are Not Broken: A Kinder Way to Be Productive",
        "Productivity Without Shame",
        "A More Compassionate Way to Get Your Life Together",
      ],
      hookDirections: [
        "If productivity advice usually makes you feel worse, this is a different approach.",
        "Sometimes what people need most is not discipline — it is a system that removes shame.",
      ],
    });
  }

  return opportunities;
}