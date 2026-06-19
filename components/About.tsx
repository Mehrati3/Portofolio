export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 bg-paper paper-grid overflow-hidden">
      <div className="max-w-3xl mx-auto relative">
        <div className="flex items-center gap-4 mb-4">
          <span className="font-mono text-xs tracking-widest text-electric font-bold bg-electric/10 px-3 py-1 rounded-md">01 — CONCEPT</span>
          <div className="h-[2px] bg-gradient-to-r from-electric/20 to-transparent flex-1"></div>
        </div>
        
        <h2 className="font-display text-4xl md:text-5xl font-extrabold text-ink tracking-tight mb-8">
          The Engineering Intersect.
        </h2>

        <div className="space-y-6 text-ink-muted text-lg leading-relaxed font-normal">
          <p>
            I hold a Bachelor's degree in <span className="text-ink font-semibold border-b-2 border-electric/30">Biomedical and Healthcare Data Engineering</span> from Cairo University. My technical architecture bridges real-time clinical telemetry loops with responsive structural system nodes.
          </p>
          <p>
            I move fluidly between complex medical domain layouts and full-scale web platforms — designing high-fidelity dashboards, interactive telemetry visuals, and responsive data applications that stay flawlessly accurate under production loads.
          </p>
        </div>
      </div>
    </section>
  );
}