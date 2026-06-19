export default function Education() {
  return (
    <section id="education" className="relative py-28 px-6 bg-bg-main border-t border-line">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-2">
          <span className="font-mono text-xs tracking-widest text-cyber-yellow font-bold bg-cyber-yellow/10 text-amber-600 dark:text-cyber-yellow px-3 py-1 rounded-md">05 — CREDENTIALS</span>
          <div className="h-[1px] bg-gradient-to-r from-electric/30 to-transparent flex-1"></div>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-ink mb-12">Education</h2>

        <div className="space-y-6">
          <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-electric/[0.03] to-neon-pink/[0.03] border border-line hover:border-electric/30 transition-all">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h3 className="font-display font-extrabold text-xl text-ink">Cairo University, Faculty of Engineering</h3>
              <span className="font-mono text-xs font-bold text-electric bg-electric/10 px-3 py-1 rounded-full">2021 – 2026</span>
            </div>
            <p className="text-ink font-bold text-base mb-1">
              Bachelor of Biomedical and Healthcare Data Engineering
            </p>
            <p className="text-ink-muted text-sm font-mono">Credit Hours System · Giza, Egypt · GPA: 3.0</p>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-line">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <h3 className="font-display font-bold text-lg text-ink">Saint Joseph de l'Apparition</h3>
              <span className="font-mono text-xs text-ink-muted bg-line px-2 py-0.5 rounded">2021</span>
            </div>
            <p className="text-ink-muted text-sm font-medium">General Secondary, Cairo</p>
          </div>
        </div>
      </div>
    </section>
  );
}