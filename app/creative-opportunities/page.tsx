"use client";

import Navbar from "../../components/Navbar";
import { useComments } from "../../context/CommentsContext";
import { classifyComments } from "../../lib/classifyComments";
import { generateOpportunities } from "../../lib/generateOpportunities";
import {
  getTopTheme,
  getCategoryBreakdown,
  getPrimaryAudienceTension,
} from "../../lib/generateInsights";

export default function CreativeOpportunitiesPage() {
  const { comments, sourceLabel } = useComments();
  const classifiedComments = classifyComments(comments);
  const opportunities = generateOpportunities(classifiedComments);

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
              Creative Opportunities
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">
              Translate audience signals into stronger content bets.
            </h1>

            <p className="text-lg text-[#5f665f] max-w-3xl mb-2">
              Suggested content directions based on recurring themes, audience demand, and emotional resonance.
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
              <p className="text-sm text-[#7d857a] mb-1">Opportunities generated</p>
              <p className="text-xl font-semibold">{opportunities.length}</p>
            </div>
          </section>

          <section className="rounded-3xl border border-[#dfe5dc] bg-white p-6 mb-10 shadow-sm">
            <p className="text-sm font-medium text-[#7f9477] mb-2">Executive Summary</p>
            <p className="text-[#4f574f] leading-relaxed mb-4">
              The clearest content opportunities come from the intersection of audience demand,
              repeated pain points, and the themes viewers are already responding to most.
            </p>

            <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-4">
              <p className="text-xs uppercase tracking-wide text-[#7f9477] mb-1">
                Primary audience tension
              </p>
              <p className="text-sm text-[#4f574f]">{primaryTension}</p>
            </div>
          </section>

          <section className="space-y-6">
            {opportunities.map((opportunity, index) => (
              <div
                key={index}
                className="rounded-3xl border border-[#dfe5dc] bg-white p-6 md:p-7 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="h-11 w-11 rounded-2xl bg-[#eef3eb] flex items-center justify-center text-lg shrink-0">
                    ✨
                  </div>
                  <span className="rounded-full bg-[#f6f7f3] border border-[#e7ece3] px-3 py-1 text-xs font-medium text-[#6a7467]">
                    Opportunity {index + 1}
                  </span>
                </div>

                <h2 className="text-2xl font-semibold tracking-tight mb-3">
                  {opportunity.idea}
                </h2>

                <p className="text-[#5f665f] leading-relaxed mb-6">
                  {opportunity.whyItMatters}
                </p>

                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-5">
                    <h3 className="text-lg font-semibold mb-3">Title Directions</h3>
                    <ul className="space-y-2 text-[#4f574f] list-disc pl-5">
                      {opportunity.titleDirections.map((title, i) => (
                        <li key={i}>{title}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-5">
                    <h3 className="text-lg font-semibold mb-3">Hook Directions</h3>
                    <ul className="space-y-2 text-[#4f574f] list-disc pl-5">
                      {opportunity.hookDirections.map((hook, i) => (
                        <li key={i}>{hook}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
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