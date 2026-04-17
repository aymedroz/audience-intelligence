"use client";

import Navbar from "../../components/Navbar";
import { useComments } from "../../context/CommentsContext";
import { classifyComments } from "../../lib/classifyComments";
import { generateStrategyMemo } from "../../lib/generateStrategyMemo";
import {
  getTopTheme,
  getCategoryBreakdown,
  getPrimaryAudienceTension,
} from "../../lib/generateInsights";

export default function StrategyMemoPage() {
  const { comments, sourceLabel } = useComments();
  const classifiedComments = classifyComments(comments);
  const memo = generateStrategyMemo(classifiedComments);

  const topTheme = getTopTheme(classifiedComments);
  const categories = getCategoryBreakdown(classifiedComments);
  const primaryTension = getPrimaryAudienceTension(classifiedComments);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f6f7f3] text-[#111111] px-6 md:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <section className="mb-10">
            <div className="inline-flex items-center rounded-full border border-[#dfe5dc] bg-white px-4 py-2 text-sm font-medium text-[#6a7467] shadow-sm mb-5">
              Strategy Memo
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">
              Summarize what matters most and what to do next.
            </h1>

            <p className="text-lg text-[#5f665f] max-w-3xl mb-2">
              A 30-day view of what the audience wants, what is resonating, and which content moves
              are worth testing next.
            </p>

            <p className="text-sm text-[#90988d]">Prototype using viewer comment data.</p>
            <p className="text-sm text-[#90988d] mt-1">Data source: {sourceLabel}</p>
          </section>

          <section className="grid gap-4 md:grid-cols-3 mb-10">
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

          <section className="rounded-3xl border border-[#dfe5dc] bg-white p-6 mb-10 shadow-sm">
            <p className="text-sm font-medium text-[#7f9477] mb-2">Executive Summary</p>
            <p className="text-[#4f574f] leading-relaxed mb-4">
              This memo reflects the strongest recurring audience patterns in the currently loaded dataset and translates them into near-term content and packaging decisions.
            </p>

            <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-4">
              <p className="text-xs uppercase tracking-wide text-[#7f9477] mb-1">
                Primary audience tension
              </p>
              <p className="text-sm text-[#4f574f]">{primaryTension}</p>
            </div>
          </section>

          <div className="space-y-6">
            <section className="rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight mb-4">What Viewers Want</h2>
              <ul className="list-disc pl-6 space-y-2 text-[#4f574f]">
                {memo.whatViewersWant.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight mb-4">What Resonates</h2>
              <ul className="list-disc pl-6 space-y-2 text-[#4f574f]">
                {memo.whatResonates.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight mb-4">What Is Missing</h2>
              <ul className="list-disc pl-6 space-y-2 text-[#4f574f]">
                {memo.whatIsMissing.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight mb-4">Next Content Bets</h2>
              <ul className="list-disc pl-6 space-y-2 text-[#4f574f]">
                {memo.nextContentBets.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight mb-4">Packaging Tests</h2>
              <ul className="list-disc pl-6 space-y-2 text-[#4f574f]">
                {memo.packagingTests.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight mb-4">Brand Signals to Protect</h2>
              <ul className="list-disc pl-6 space-y-2 text-[#4f574f]">
                {memo.brandSignalsToProtect.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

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