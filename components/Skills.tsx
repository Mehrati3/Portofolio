const clusters = [
  { label: "Web & Software", skills: ["TypeScript", "JavaScript", "Next.js", "HTML", "CSS", "C#", ".NET"] },
  { label: "Engineering & Data", skills: ["Python", "C++", "C", "Matlab", "PostgreSQL"] },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 bg-bg-dark dot-grid border-t border-line">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-2">
          <span className="font-mono text-xs tracking-widest text-electric font-bold bg-electric/10 px-3 py-1 rounded-md">03 — TECH MATRIX</span>
          <div className="h-[1px] bg-gradient-to-r from-electric/30 to-transparent flex-1"></div>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-ink mb-12">Skills Layout</h2>

        <div className="grid sm:grid-cols-2 gap-8">
          {clusters.map((cluster) => (
            <div key={cluster.label} className="bg-card p-6 rounded-2xl border border-line shadow-sm">
              <p className="font-display font-black text-base text-ink mb-6 pb-2 border-b-2 border-gradient-to-r from-electric to-transparent inline-block">
                {cluster.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {cluster.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs font-bold px-3 py-2 rounded-xl bg-bg-main border border-line text-ink hover:border-electric hover:text-electric transition-all shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}