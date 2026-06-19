export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6 bg-bg-dark dot-grid border-t border-line overflow-hidden transition-colors duration-200">
      {/* Background glow orbs - changes opacity automatically based on dark mode */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-gradient-to-t from-neon-pink/10 to-transparent rounded-full blur-[100px] pointer-events-none opacity-60 dark:opacity-100"></div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <span className="inline-block font-mono text-xs tracking-widest text-neon-pink font-bold bg-neon-pink/10 border border-neon-pink/20 px-3 py-1 rounded-md mb-4">
          06 — PIPELINE
        </span>
        
        {/* FIXED: Uses text-ink (Dark in light mode, White in dark mode) */}
        <h2 className="font-display text-4xl md:text-6xl font-black text-ink tracking-tight mb-6">
          Let's initiate a layout.
        </h2>
        
        {/* FIXED: Uses text-ink-muted for high contrast on both modes */}
        <p className="text-ink-muted text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-12">
          Open to impactful technical roles and creative products across Egypt and the UK. Let's engineer high-fidelity software or medical system architectures.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <a
            href="mailto:mehratisameh03@gmail.com"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-electric to-neon-pink hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-electric/20"
          >
            Email Me
          </a>
          <a
            href="tel:+201220475497"
            
            className="w-full sm:w-auto font-mono px-6 py-4 rounded-xl border border-line bg-card text-ink hover:border-electric transition-all"
          >
            +20 122 047 5497
          </a>
        </div>

        {/* FIXED: Cleaned up link colors using text-ink-muted and explicit hover rules */}
        <div className="flex justify-center gap-6 border-t border-line pt-8 max-w-xs mx-auto text-sm font-mono text-ink-muted">
          <a href="https://github.com/Mehrati3" target="_blank" rel="noreferrer" className="hover:text-electric transition-colors">GitHub</a>
          <span className="text-line">•</span>
          <a href="https://www.linkedin.com/in/mehrati-sameh-932979277/" target="_blank" rel="noreferrer" className="hover:text-neon-pink transition-colors">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}