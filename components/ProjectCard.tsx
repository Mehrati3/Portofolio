type Props = { title: string; description: string; tech: string[]; link: string; };

export default function ProjectCard({ title, description, tech, link }: Props) {
  return (
    <div className="group relative bg-card border border-line rounded-2xl p-8 shadow-sm flex flex-col justify-between overflow-hidden transition-all duration-300 md:hover:shadow-2xl md:hover:shadow-indigo-500/10 md:hover:border-electric">
      
      {/* FIXED: Line indicator is fully visible on mobile, and scales smoothly on desktop hover */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-electric to-neon-pink opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"></div>
      
      <div>
        {/* FIXED: Title is vibrant or high-contrast by default, with an optional shift on desktop */}
        <h3 className="font-display font-bold text-xl text-ink md:group-hover:text-electric transition-colors mb-3">
          {title}
        </h3>
        <p className="text-ink-muted text-sm md:text-base leading-relaxed mb-6">
          {description}
        </p>
      </div>
      
      <div>
        <div className="flex flex-wrap gap-1.5 mb-6">
          {tech.map((t) => (
            <span 
              key={t} 
              
              className="font-mono text-[11px] font-bold px-3 py-1 rounded-full bg-badge-bg text-electric md:bg-bg-dark md:text-ink-muted md:group-hover:bg-electric/10 md:group-hover:text-electric transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
        
        {/* FIXED: Text and arrow are permanently colored and visible for immediate tapping */}
        <a 
          href={link} 
          target="_blank" 
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-neon-pink md:text-ink md:group-hover:text-neon-pink transition-all duration-200"
        >
          Explore Artifact <span className="font-sans translate-x-0 md:group-hover:translate-x-1 transition-transform">→</span>
        </a>
      </div>
    </div>
  );
}