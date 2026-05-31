export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For YouTube · Twitch · TikTok
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Turn any platform into a{" "}
          <span className="text-[#58a6ff]">channel-based TV</span>{" "}experience
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Stop endless scrolling. ChannelTV overlays a linear TV interface on your favorite streaming platforms — complete with channel switching, program guides, and curated playlists.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Get ChannelTV — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Works as a browser extension + web app.</p>

        {/* Channel preview mockup */}
        <div className="mt-16 bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden text-left">
          <div className="bg-[#0d1117] px-4 py-2 flex items-center gap-2 border-b border-[#30363d]">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
            <span className="ml-4 text-xs text-[#8b949e]">ChannelTV — YouTube</span>
          </div>
          <div className="flex">
            <div className="w-48 border-r border-[#30363d] p-3 space-y-1 hidden md:block">
              {["CH 01 · Gaming","CH 02 · Music","CH 03 · News","CH 04 · Comedy","CH 05 · Tech"].map((ch, i) => (
                <div key={ch} className={`px-3 py-2 rounded text-sm ${i === 0 ? "bg-[#58a6ff] text-[#0d1117] font-bold" : "text-[#8b949e] hover:bg-[#21262d]"}`}>
                  {ch}
                </div>
              ))}
            </div>
            <div className="flex-1 p-4">
              <div className="bg-[#21262d] rounded-lg aspect-video flex items-center justify-center mb-3">
                <span className="text-4xl">▶</span>
              </div>
              <p className="text-white font-semibold text-sm">Now Playing: Top Gaming Streams</p>
              <p className="text-[#8b949e] text-xs mt-1">CH 01 · Gaming · Live</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="max-w-4xl mx-auto px-6 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: "📺", title: "Linear TV Browsing", desc: "Flip through channels just like classic TV — no algorithm, no rabbit holes." },
          { icon: "📋", title: "Program Guide", desc: "See what's on across all channels with a full EPG-style program guide." },
          { icon: "🎛️", title: "Multi-Platform", desc: "Works across YouTube, Twitch, and TikTok from one unified interface." }
        ].map(f => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] mb-6">/month · cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Browser extension for Chrome & Firefox",
              "YouTube, Twitch & TikTok support",
              "Custom channel creation",
              "Program guide (EPG)",
              "Curated playlist channels",
              "Priority support"
            ].map(item => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Start Watching — $19/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which platforms are supported?",
              a: "ChannelTV currently supports YouTube, Twitch, and TikTok. More platforms are on the roadmap based on user demand."
            },
            {
              q: "How does the browser extension work?",
              a: "Install the extension, visit any supported platform, and ChannelTV overlays a channel-style interface using the platform's public API. No login required for basic features."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel anytime from your billing dashboard. You keep access until the end of your billing period."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} ChannelTV. All rights reserved.
      </footer>
    </main>
  );
}
