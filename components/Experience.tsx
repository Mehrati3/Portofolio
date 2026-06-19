const experience = [
  {
    company: "Siemens EDA",
    role: "Digital Twin System Specialist",
    period: "08/2025 – Present",
    points: [
      "Developing a digital twin system for automated blood pressure control in ICUs",
      "Utilizing Siemens EDA tools for system modeling, simulation, and validation",
      "Integrating models with control algorithms to simulate real-time patient response",
    ],
  },
  { company: "Movere — Prosthetics and Orthotics", role: "Biomedical Engineer Intern", period: "08/2025 – 09/2025", points: [] },
  { company: "Baheya Foundation for Early Cancer Detection", role: "Clinical Engineer Intern", period: "07/2025 – 08/2025", points: [] },
  { company: "Silver Key Technologies", role: "Full-Stack Web Developer Intern", period: "03/2024 – 07/2024", points: [] },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6 bg-bg-main border-t border-line">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-2">
          <span className="font-mono text-xs tracking-widest text-neon-pink font-bold bg-neon-pink/10 px-3 py-1 rounded-md">02 — JOURNEY</span>
          <div className="h-[1px] bg-gradient-to-r from-neon-pink/30 to-transparent flex-1"></div>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-ink mb-12">Experience</h2>

        <div className="relative border-l-2 border-gradient-to-b border-line pl-6 ml-2 space-y-12">
          {experience.map((job) => (
            <div key={job.company + job.period} className="relative group">
              {/* Timeline node icon accent indicator */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-bg-main border-2 border-electric group-hover:bg-neon-pink transition-colors"></div>
              
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-display font-extrabold text-xl text-ink group-hover:text-electric transition-colors">{job.company}</h3>
                <span className="font-mono text-xs font-bold text-neon-pink bg-badge-bg px-3 py-1 rounded-full">{job.period}</span>
              </div>
              {job.role && <p className="text-electric font-semibold text-sm mb-3">{job.role}</p>}
              {job.points.length > 0 && (
                <ul className="space-y-2 text-ink-muted text-sm md:text-base list-none pl-0">
                  {job.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-electric mt-1">✦</span> {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}