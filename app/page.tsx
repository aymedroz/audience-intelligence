"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import { useComments } from "../context/CommentsContext";
import { extractYouTubeVideoId } from "../lib/extractYouTubeVideoId";
import { mockVideoComments } from "../data/mockVideoComments";

export default function Home() {
  const { loadSampleComments, setComments, comments, sourceLabel } = useComments();

  const [videoUrl, setVideoUrl] = useState("");
  const [statusMessage, setStatusMessage] = useState(
    "Load the sample dataset or analyze a demo YouTube URL."
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [loadedVideoId, setLoadedVideoId] = useState<string | null>(null);

  const handleLoadSample = () => {
    loadSampleComments();
    setLoadedVideoId(null);
    setAnalysisComplete(true);
    setStatusMessage("Sample dataset loaded. You can now explore the dashboard pages.");
  };

  const handleAnalyzeVideo = async () => {
    if (!videoUrl.trim()) {
      setStatusMessage("Please paste a YouTube URL first.");
      setAnalysisComplete(false);
      return;
    }

    const videoId = extractYouTubeVideoId(videoUrl);

    if (!videoId) {
      setStatusMessage("Could not read a valid YouTube video ID from that URL.");
      setAnalysisComplete(false);
      return;
    }

    setIsAnalyzing(true);
    setAnalysisComplete(false);
    setStatusMessage("Analyzing video comments...");

    await new Promise((resolve) => setTimeout(resolve, 900));

    const matchedComments = mockVideoComments[videoId];

    if (!matchedComments) {
      setIsAnalyzing(false);
      setLoadedVideoId(null);
      setStatusMessage(
        `No mock dataset is available yet for video ID "${videoId}". Try one of the demo IDs below.`
      );
      return;
    }

    setComments(matchedComments, `YouTube URL demo: ${videoId}`);
    setLoadedVideoId(videoId);
    setIsAnalyzing(false);
    setAnalysisComplete(true);
    setStatusMessage(
      `Loaded comments for demo video "${videoId}". You can now explore the updated analysis.`
    );
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f6f7f3] text-[#111111] px-6 md:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <section className="mb-14">
            <div className="inline-flex items-center rounded-full border border-[#dfe5dc] bg-white px-4 py-2 text-sm font-medium text-[#6a7467] shadow-sm mb-6">
              Audience Intelligence Prototype
            </div>

            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] max-w-4xl mb-5">
              Turn viewer feedback into content strategy, packaging ideas, and brand insight.
            </h1>

            <p className="text-lg md:text-xl text-[#5f665f] max-w-3xl leading-relaxed mb-8">
              A lightweight MVP for analyzing viewer comments, identifying recurring audience
              signals, and translating them into content opportunities and strategic recommendations.
            </p>
          </section>

          <section className="rounded-3xl border border-[#dfe5dc] bg-white p-8 shadow-sm mb-12">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#7f9477] mb-3">Data Controls</p>
              <h2 className="text-3xl font-semibold tracking-tight mb-3">
                Load comment data into the prototype
              </h2>
              <p className="text-[#5f665f] leading-relaxed mb-6">
                Paste a demo YouTube URL to simulate live analysis, or load the sample dataset to
                explore the current MVP experience.
              </p>

              <div className="flex flex-col gap-4">
                <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="Paste a YouTube video URL here"
                  disabled={isAnalyzing}
                  className="w-full rounded-2xl border border-[#dfe5dc] bg-[#f9faf7] px-4 py-3 text-sm text-[#111111] outline-none focus:border-[#a8b8a0] focus:ring-2 focus:ring-[#dfe5dc] disabled:opacity-60"
                />

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleAnalyzeVideo}
                    disabled={isAnalyzing}
                    className="rounded-full bg-[#7f9477] text-white px-5 py-3 text-sm font-medium shadow-sm hover:opacity-90 transition disabled:opacity-60"
                  >
                    {isAnalyzing ? "Analyzing..." : "Analyze Video"}
                  </button>

                  <button
                    onClick={handleLoadSample}
                    disabled={isAnalyzing}
                    className="rounded-full border border-[#dfe5dc] bg-white px-5 py-3 text-sm font-medium text-[#4f574f] shadow-sm hover:bg-[#eef3eb] transition disabled:opacity-60"
                  >
                    Load Sample Data
                  </button>
                </div>

                <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-4">
                  <p className="text-sm text-[#5f665f] mb-3">{statusMessage}</p>

                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl bg-white border border-[#e7ece3] p-4">
                      <p className="text-xs uppercase tracking-wide text-[#7f9477] mb-1">
                        Current source
                      </p>
                      <p className="text-sm font-medium text-[#111111]">{sourceLabel}</p>
                    </div>

                    <div className="rounded-2xl bg-white border border-[#e7ece3] p-4">
                      <p className="text-xs uppercase tracking-wide text-[#7f9477] mb-1">
                        Comments loaded
                      </p>
                      <p className="text-sm font-medium text-[#111111]">{comments.length}</p>
                    </div>
                  </div>

                  <div className="text-xs text-[#7d857a] space-y-1 mt-4">
                    <p>Demo URLs you can use right now:</p>
                    <p>• https://www.youtube.com/watch?v=purpose-video-1</p>
                    <p>• https://www.youtube.com/watch?v=ai-workflow-1</p>
                    <p>• https://www.youtube.com/watch?v=reset-system-1</p>
                  </div>
                </div>

                {analysisComplete && (
                  <div className="rounded-2xl border border-[#d8e4d3] bg-[#eef3eb] p-5">
                    <p className="text-sm font-medium text-[#5b7053] mb-2">
                      Analysis ready
                    </p>
                    <p className="text-sm text-[#4f574f] mb-4">
                      {loadedVideoId
                        ? `Loaded dataset for demo video "${loadedVideoId}".`
                        : "Sample dataset loaded successfully."}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href="/audience-pulse"
                        className="rounded-full bg-[#7f9477] text-white px-4 py-2 text-sm font-medium shadow-sm hover:opacity-90 transition"
                      >
                        View Audience Pulse
                      </a>

                      <a
                        href="/creative-opportunities"
                        className="rounded-full border border-[#dfe5dc] bg-white px-4 py-2 text-sm font-medium text-[#4f574f] hover:bg-[#f9faf7] transition"
                      >
                        View Creative Opportunities
                      </a>

                      <a
                        href="/strategy-memo"
                        className="rounded-full border border-[#dfe5dc] bg-white px-4 py-2 text-sm font-medium text-[#4f574f] hover:bg-[#f9faf7] transition"
                      >
                        View Strategy Memo
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-3 mb-14">
            <a
              href="/audience-pulse"
              className="group rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="h-11 w-11 rounded-2xl bg-[#eef3eb] flex items-center justify-center text-lg">
                  📡
                </div>
                <span className="text-xs text-[#7d857a] group-hover:text-[#4f574f] transition">
                  Open →
                </span>
              </div>

              <h2 className="text-xl font-semibold mb-2">Audience Pulse</h2>
              <p className="text-sm text-[#5f665f] leading-relaxed">
                Explore themes, sentiment, requests, confusion, and viewer impact signals.
              </p>
            </a>

            <a
              href="/creative-opportunities"
              className="group rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="h-11 w-11 rounded-2xl bg-[#eef3eb] flex items-center justify-center text-lg">
                  ✨
                </div>
                <span className="text-xs text-[#7d857a] group-hover:text-[#4f574f] transition">
                  Open →
                </span>
              </div>

              <h2 className="text-xl font-semibold mb-2">Creative Opportunities</h2>
              <p className="text-sm text-[#5f665f] leading-relaxed">
                Turn audience feedback into video ideas, title directions, and hook angles.
              </p>
            </a>

            <a
              href="/strategy-memo"
              className="group rounded-3xl border border-[#dfe5dc] bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="h-11 w-11 rounded-2xl bg-[#eef3eb] flex items-center justify-center text-lg">
                  🧠
                </div>
                <span className="text-xs text-[#7d857a] group-hover:text-[#4f574f] transition">
                  Open →
                </span>
              </div>

              <h2 className="text-xl font-semibold mb-2">Strategy Memo</h2>
              <p className="text-sm text-[#5f665f] leading-relaxed">
                Summarize what the audience wants, what resonates, and what to test next.
              </p>
            </a>
          </section>

          <section className="rounded-3xl border border-[#dfe5dc] bg-white p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#7f9477] mb-3">
                  What this prototype does
                </p>
                <h2 className="text-3xl font-semibold tracking-tight mb-3">
                  Converts audience feedback into decisions.
                </h2>
                <p className="text-[#5f665f] leading-relaxed">
                  This MVP uses structured viewer comment data to simulate how audience feedback can
                  be translated into strategic recommendations for a YouTube channel.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-1 w-full md:max-w-sm">
                <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-5">
                  <h3 className="font-semibold mb-1">Signal Detection</h3>
                  <p className="text-sm text-[#5f665f]">
                    Themes, sentiment, requests, confusion, and impact signals.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-5">
                  <h3 className="font-semibold mb-1">Creative Translation</h3>
                  <p className="text-sm text-[#5f665f]">
                    Video ideas, packaging directions, and hook angles.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f6f7f3] border border-[#e7ece3] p-5">
                  <h3 className="font-semibold mb-1">Strategic Output</h3>
                  <p className="text-sm text-[#5f665f]">
                    Clear recommendations on what to double down on next.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <p className="text-xs text-[#90988d] mt-10">
            Current prototype supports sample data plus mock YouTube URL analysis flows.
          </p>
        </div>
      </main>
    </>
  );
}