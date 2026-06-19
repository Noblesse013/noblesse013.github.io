import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Github } from "./BrandIcons";
import { CommandHeader } from "./TermUI";
import { projects } from "../data/projects";
import { sfx } from "../utils/soundEffects";

const FILTERS = [
  { label: "--all", value: null },
  { label: "--software", value: "software" },
  { label: "--research", value: "research" },
  { label: "--open-source", value: "open-source" },
];

export default function Projects() {
  const [active, setActive] = useState(null);

  const filtered = active === null ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <CommandHeader command="ls ~/projects --filter" comment="personal, research & open-source builds" />

        {/* Flag filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8 font-mono text-xs">
          <span className="text-term-dim">$ ls</span>
          {FILTERS.map((f) => (
            <button
              key={f.label}
              onClick={() => setActive(f.value)}
              aria-pressed={active === f.value}
              className={`px-2 py-1 rounded border transition-colors ${
                active === f.value
                  ? "border-accent text-accent bg-accent-soft text-glow"
                  : "border-term-line text-term-dim hover:border-accent-dim hover:text-term-fg"
              }`}
            >
              {f.label}
            </button>
          ))}
          <span className="text-term-dim ml-1">→ {filtered.length} found</span>
        </div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
                transition={{ duration: 0.3 }}
                onMouseEnter={() => sfx.hover()}
                className="group flex flex-col border border-term-line rounded-lg bg-term-surface/70 hover:border-accent-dim hover:shadow-glow transition-all overflow-hidden"
              >
                {/* titlebar */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-term-line bg-term-surface2">
                  <span className="font-mono text-sm text-accent text-glow truncate">
                    <span className="text-term-dim">~/</span>
                    {project.name.toLowerCase()}
                  </span>
                  <span className="font-mono text-[0.65rem] text-term-dim shrink-0 ml-2">
                    {project.category}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <p className="font-mono text-xs text-term-dim mb-2">$ cat README.md</p>
                  <p className="text-sm text-term-fg leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 text-[0.65rem] font-mono text-term-dim border border-term-line rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-3 border-t border-term-line font-mono text-xs">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo`}
                        className="inline-flex items-center gap-1.5 text-term-dim hover:text-accent transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        curl --live
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
