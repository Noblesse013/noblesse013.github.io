import { motion } from "framer-motion";
import { CommandHeader } from "./TermUI";
import { experience } from "../data/experience";

// Deterministic short hash per entry, just for flavour.
function shortHash(id) {
  return (id * 0x9e3779b1).toString(16).slice(-7).padStart(7, "0");
}

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <CommandHeader command="git log --all --author='Mehreen Fiona'" comment="commit history across engineering & mentorship roles" />

        <div className="relative pl-4 sm:pl-6">
          {/* git graph spine */}
          <div className="absolute left-1 sm:left-2 top-1 bottom-1 w-px bg-term-line" aria-hidden="true" />

          <div className="space-y-8">
            {experience.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="relative"
              >
                {/* node */}
                <div
                  className="absolute -left-[1.05rem] sm:-left-[1.55rem] top-1.5 w-3 h-3 rounded-full bg-term-bg border-2 border-accent shadow-glow"
                  aria-hidden="true"
                />

                <p className="font-mono text-xs sm:text-sm">
                  <span className="text-term-amber">commit {shortHash(job.id)}</span>
                  {i === 0 && (
                    <span className="text-term-cyan"> (HEAD → main, origin/main)</span>
                  )}
                  <span className="ml-2 inline-block px-1.5 py-0.5 rounded bg-term-surface2 border border-term-line text-[0.65rem] text-term-dim align-middle">
                    {job.type}
                  </span>
                </p>
                <p className="font-mono text-xs text-term-dim">
                  Author: <span className="text-term-fg">Mehreen Mallick Fiona</span>
                  {job.employment && <span className="text-term-dim"> · {job.employment}</span>}
                </p>
                <p className="font-mono text-xs text-term-dim">
                  Date:&nbsp;&nbsp; {job.duration}
                </p>
                <p className="font-mono text-xs text-term-dim mb-3">
                  Where:&nbsp; {job.location}
                </p>

                <div className="pl-3 sm:pl-4 border-l border-term-line">
                  <p className="text-sm text-accent text-glow font-mono mb-2">
                    {job.role} @ {job.company}
                  </p>
                  <ul className="space-y-1.5">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="text-sm text-term-fg leading-relaxed flex gap-2">
                        <span className="text-term-dim shrink-0 font-mono">+</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {job.skills && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {job.skills.map((s) => (
                        <span
                          key={s}
                          className="px-1.5 py-0.5 text-[0.65rem] font-mono text-term-dim border border-term-line rounded"
                        >
                          ◆ {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-10 pl-4 sm:pl-6">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 border border-term-line rounded text-term-fg hover:border-accent-dim hover:text-accent transition-all text-sm font-mono"
          >
            <span className="text-term-dim group-hover:text-accent">$</span>
            cat resume.pdf | less
          </a>
        </div>
      </div>
    </section>
  );
}
