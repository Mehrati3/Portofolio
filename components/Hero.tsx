export default function Hero() {
  const facts = [
    { label: "Status", value: "Graduate" },
    { label: "Degree", value: "Biomedical & Healthcare Data Eng., 2026" },
    { label: "Current Focus", value: "Digital Twins & Clinical Simulation" },
    { label: "Open to", value: "Egypt & UK" },
    { label: "Languages", value: "Arabic, French, English" },
  ];

  const ticker = [
    "DIGITAL TWINS", "REACT", "SIGNAL PROCESSING", "TYPESCRIPT",
    "CLINICAL DATA", "NEXT.JS", "MEDICAL DEVICES", "PYTHON",
  ];

  return (
    
    <section className="relative bg-bg-main dot-grid pt-40 pb-0 overflow-hidden transition-colors duration-200">
      
      {/* Dynamic Ambient Blur Orbs — Opacity drops significantly in light mode so they don't wash out text */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-electric/20 dark:bg-electric/10 rounded-full blur-[120px] pointer-events-none opacity-40 dark:opacity-100"></div>
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 w-96 h-96 bg-neon-pink/10 rounded-full blur-[150px] pointer-events-none opacity-30 dark:opacity-100"></div>

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-[1.4fr_1fr] gap-12 items-center pb-24">
        <div>
          <span className="inline-block font-mono text-xs font-bold tracking-widest uppercase text-white bg-gradient-to-r from-electric to-neon-pink px-4 py-1.5 rounded-full shadow-lg shadow-electric/20 mb-6">
            ⚡ Open to opportunities — Egypt &amp; UK
          </span>

          {/* FIXED: Swapped text-white for text-ink (Dark Slate -> Crisp Silver/White) */}
          <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight text-ink leading-[1.05]">
            Méhrati Sameh Milad
          </h1>

          <p className="mt-6 text-2xl font-bold font-display tracking-tight gradient-text">
            Biomedical Engineer &amp; Full-Stack Developer
          </p>

          {/* FIXED: Swapped text-slate-400 for text-ink-muted */}
          <p className="mt-6 text-base md:text-lg text-ink-muted leading-relaxed max-w-xl">
            Biomedical &amp; Healthcare Data Engineering graduate with hands-on full-stack
            development expertise — bridging clinical hardware problem spaces with high-performance production software.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="mailto:mehratisameh03@gmail.com"
              className="px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-electric to-neon-pink hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-electric/30"
            >
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/mehrati-sameh-932979277/"
              target="_blank"
              rel="noreferrer"
              
              className="px-6 py-4 rounded-xl font-semibold text-ink border border-line bg-card hover:border-electric transition-all"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Info Grid Card */}
        {/* FIXED: Uses bg-card and border-line to remain clean and visible in both states */}
        <div className="bg-card border border-line rounded-2xl overflow-hidden shadow-xl relative group hover:border-electric/30 transition-all">
          <div className="px-6 py-4 border-b border-line bg-gradient-to-r from-electric/5 to-transparent">
            <span className="font-mono text-xs tracking-widest uppercase text-electric font-bold">
              // Core Technical Matrix
            </span>
          </div>
          <dl className="divide-y divide-line">
            {facts.map((f) => (
              <div key={f.label} className="px-6 py-4 flex justify-between gap-4 items-baseline hover:bg-bg-dark/50 transition-colors">
                {/* FIXED: Grid parameters use text-ink-muted and text-ink labels */}
                <dt className="text-sm font-mono text-ink-muted">{f.label}</dt>
                <dd className="text-sm font-semibold text-ink text-right">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Infinite Ticker Bar */}
      {/* FIXED: Subtly lightens or darkens with border-line background fills */}
      <div className="border-t border-line py-6 overflow-hidden whitespace-nowrap bg-bg-dark/60 backdrop-blur-md">
        <div className="inline-flex marquee-track">
          {[...ticker, ...ticker].map((word, i) => (
            <span key={i} className="font-mono text-xs font-bold tracking-widest text-ink-muted/60 mx-8 flex items-center gap-4">
              {word} <span className="w-1.5 h-1.5 rounded-full bg-neon-pink"></span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}