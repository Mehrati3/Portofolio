import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6 bg-[var(--paper)] border-t border-[var(--line)]">
      <div className="max-w-5xl mx-auto">
        <span className="font-mono text-xs tracking-widest text-[var(--ink-muted)]">04 — PROJECTS</span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--ink)] mt-2 mb-10">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p) => <ProjectCard key={p.title} {...p} />)}
        </div>
      </div>
    </section>
  );
}