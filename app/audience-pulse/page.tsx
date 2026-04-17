"use client";

import Navbar from "../../components/Navbar";
import { useComments } from "../../context/CommentsContext";
import { classifyComments } from "../../lib/classifyComments";
import {
  getSentimentBreakdown,
  getCategoryBreakdown,
  getTopThemes,
  getCommentsByCategory,
  getTopTheme,
  generateExecutiveSummary,
} from "../../lib/generateInsights";

export default function AudiencePulsePage() {
  const { comments, sourceLabel } = useComments();
  const classifiedComments = classifyComments(comments);

  const sentiment = getSentimentBreakdown(classifiedComments);
  const categories = getCategoryBreakdown(classifiedComments);
  const topThemes = getTopThemes(classifiedComments);
  const topTheme = getTopTheme(classifiedComments);
  const executiveSummary = generateExecutiveSummary(classifiedComments);

  const requestComments = getCommentsByCategory(classifiedComments, "request");
  const confusionComments = getCommentsByCategory(classifiedComments, "confusion");
  const impactComments = getCommentsByCategory(classifiedComments, "impact");

  const totalComments = classifiedComments.length || 1;
  const maxThemeCount = topThemes.length > 0 ? topThemes[0].count : 1;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f6f7f3] text-[#111111] px-6 md:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <section className="mb-10">
            <div className="inline-flex items-center rounded-full border border-[#dfe5dc] bg-white px-4 py-2 text-sm font-medium text-[#6a7467] shadow-sm mb-5">
              Audience Pulse
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">
              Understand what viewers are saying and responding to.
            </h1>

            <p className="text-lg text-[#5f665f] max-w-3xl mb-2">
              A snapshot of recurring themes, requests, confusion points, and meaningful impact signals.
            </p>

            <p className="text-sm text-[#90988d]">
              Prototype using sample viewer comment data.
            </p>
            <p className="text-sm text-[#90988d] mt-1">Data source: {sourceLabel}</p>
          </section>

          <section className="rounded-3xl border border-[#dfe5dc] bg-white p-6 mb-10 shadow-sm">
            <p className="text-sm font-medium text-[#7f9477] mb-2">Executive Summary</p>
            <p className="text-[#4f574f] leading-relaxed">{executiveSummary}</p>
          </section>

          <section className="grid gap-4 md:grid-cols-4 mb-10">
            <div className="rounded-3xl border border-[#dfe5dc] bg-white p-5 shadow-sm">
              <p className="text-sm text-[#7d857a] mb-1">Comments analyzed</p>
              <p className="text-3xl font-semibold">{classifiedComments.length}</p>
            </div>

            <div className="rounded-3xl border border-[#dfe5dc] bg-white p-5 shadow-sm">
              <p className="text-sm text-[#7d857a] mb-1">Top theme</p>
              <p className="text-xl font-semibold">{topTheme?.theme || "N/A"}</p>
            </div>

            <div className="rounded-3xl border border-[#dfe5dc] bg-white p-5 shadow-sm">
              <p className="text-sm text-[#7d857a] mb-1">Request signals</p>
              <p className="text-xl font-semibold">{categories.request}</p>
            </div>

            <div className="rounded-3xl border border-[#dfe5dc] bg-white p-5 shadow-sm">
              <p className="text-sm text-[#7d857a] mb-1">Impact comments</p>
              <p className="text-xl font-semibold">{categories.impact}</p>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-2 mb-10">
            <div className="rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight mb-5">Theme Distribution</h2>

              <div className="space-y-4">
                {topThemes.map((theme) => {
                  const width = `${(theme.count / maxThemeCount) * 100}%`;
                  const percentage = Math.round((theme.count / totalComments) * 100);

                  return (
                    <div key={theme.theme}>
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-[#111111]">{theme.theme}</p>
                        <p className="text-sm text-[#6a7467]">
                          {theme.count} comments • {percentage}%
                        </p>
                      </div>

                      <div className="h-3 rounded-full bg-[#eef1eb] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#a8b8a0]"
                          style={{ width }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight mb-5">Category Breakdown</h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-4">
                  <p className="text-sm text-[#7d857a] mb-1">Praise</p>
                  <p className="text-2xl font-semibold">{categories.praise}</p>
                </div>

                <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-4">
                  <p className="text-sm text-[#7d857a] mb-1">Requests</p>
                  <p className="text-2xl font-semibold">{categories.request}</p>
                </div>

                <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-4">
                  <p className="text-sm text-[#7d857a] mb-1">Confusion</p>
                  <p className="text-2xl font-semibold">{categories.confusion}</p>
                </div>

                <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-4">
                  <p className="text-sm text-[#7d857a] mb-1">Impact</p>
                  <p className="text-2xl font-semibold">{categories.impact}</p>
                </div>

                <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-4">
                  <p className="text-sm text-[#7d857a] mb-1">Criticism</p>
                  <p className="text-2xl font-semibold">{categories.criticism}</p>
                </div>

                <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-4">
                  <p className="text-sm text-[#7d857a] mb-1">Questions</p>
                  <p className="text-2xl font-semibold">{categories.question}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold tracking-tight mb-4">Sentiment Breakdown</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-[#dfe5dc] bg-white p-5 shadow-sm">
                <p className="text-sm text-[#7d857a] mb-1">Positive</p>
                <p className="text-2xl font-semibold">{sentiment.positive}</p>
              </div>

              <div className="rounded-3xl border border-[#dfe5dc] bg-white p-5 shadow-sm">
                <p className="text-sm text-[#7d857a] mb-1">Neutral</p>
                <p className="text-2xl font-semibold">{sentiment.neutral}</p>
              </div>

              <div className="rounded-3xl border border-[#dfe5dc] bg-white p-5 shadow-sm">
                <p className="text-sm text-[#7d857a] mb-1">Negative</p>
                <p className="text-2xl font-semibold">{sentiment.negative}</p>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold tracking-tight mb-4">Recurring Requests</h2>
            <div className="space-y-3">
              {requestComments.map((comment, index) => (
                <div
                  key={index}
                  className="rounded-3xl border border-[#dfe5dc] bg-white p-5 shadow-sm"
                >
                  <p className="text-[#111111] leading-relaxed">{comment.commentText}</p>
                  <p className="text-sm text-[#7d857a] mt-3">{comment.videoTitle}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold tracking-tight mb-4">Confusion Signals</h2>
            <div className="space-y-3">
              {confusionComments.map((comment, index) => (
                <div
                  key={index}
                  className="rounded-3xl border border-[#dfe5dc] bg-white p-5 shadow-sm"
                >
                  <p className="text-[#111111] leading-relaxed">{comment.commentText}</p>
                  <p className="text-sm text-[#7d857a] mt-3">{comment.videoTitle}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight mb-4">Viewer Impact Signals</h2>
            <div className="space-y-3">
              {impactComments.map((comment, index) => (
                <div
                  key={index}
                  className="rounded-3xl border border-[#dfe5dc] bg-white p-5 shadow-sm"
                >
                  <p className="text-[#111111] leading-relaxed">{comment.commentText}</p>
                  <p className="text-sm text-[#7d857a] mt-3">{comment.videoTitle}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-12">
            <a href="/" className="text-sm text-[#6a7467] hover:text-[#111111] hover:underline">
              ← Back to Home
            </a>
          </div>
        </div>
      </main>
    </>
  );
}