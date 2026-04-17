export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#dfe5dc] bg-white/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-[#7f9477] text-white flex items-center justify-center text-sm font-semibold shadow-sm">
            AI
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#7f9477] font-medium">
              Prototype
            </p>
            <p className="text-sm md:text-base font-semibold text-[#111111] leading-tight">
              Ali Audience Intelligence
            </p>
          </div>
        </a>

        <div className="flex items-center gap-2 rounded-full border border-[#dfe5dc] bg-[#f8faf7] px-2 py-2 shadow-sm">
          <a
            href="/audience-pulse"
            className="rounded-full px-4 py-2 text-sm font-medium text-[#4f574f] hover:bg-[#eef3eb] hover:text-[#111111] transition"
          >
            Audience Pulse
          </a>
          <a
            href="/creative-opportunities"
            className="rounded-full px-4 py-2 text-sm font-medium text-[#4f574f] hover:bg-[#eef3eb] hover:text-[#111111] transition"
          >
            Creative Opportunities
          </a>
          <a
            href="/strategy-memo"
            className="rounded-full px-4 py-2 text-sm font-medium text-[#4f574f] hover:bg-[#eef3eb] hover:text-[#111111] transition"
          >
            Strategy Memo
          </a>
        </div>
      </div>
    </nav>
  );
}