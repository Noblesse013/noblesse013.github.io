import { motion } from "framer-motion";
import { CommandHeader, Window } from "./TermUI";
import { learningHighlights } from "../data/learningHighlights";

export default function LearningHighlights() {
  return (
    <section id="learning" className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <CommandHeader command="history | grep learn" comment="courses, books & self-directed milestones" />

        <Window title="~/.bash_history">
          <ol className="space-y-4">
            {learningHighlights.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="font-mono text-sm flex gap-3"
              >
                <span className="text-term-dim shrink-0 tabular-nums w-8 text-right select-none">
                  {String(i + 1).padStart(3, "0")}
                </span>
                <div className="min-w-0">
                  <p>
                    <span className="text-term-dim">$ </span>
                    <span className="text-accent text-glow">learn</span>{" "}
                    <span className="text-term-fg">{item.name}</span>{" "}
                    <span className="text-term-cyan">--from</span>{" "}
                    <span className="text-term-dim">{item.platform}</span>{" "}
                    <span className="text-term-cyan">--year</span>{" "}
                    <span className="text-term-amber">{item.year}</span>
                  </p>
                  {item.expiresYear && (
                    <p className="text-xs text-term-dim">
                      <span className="text-term-line2">Expires:</span>
                      <span className="text-term-amber ml-1">{item.expiresYear}</span>
                    </p>
                  )}
                  <p className="text-xs text-term-dim mt-1 pl-4 leading-relaxed">
                    <span className="text-term-line2"># </span>
                    {item.takeaway}
                  </p>
                  {item.link && (
                    <p className="text-xs text-term-cyan mt-1.5 pl-4 leading-relaxed">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-accent transition-colors"
                      >
                        → view credential
                      </a>
                    </p>
                  )}
                  {item.credentialId && (
                    <p className="text-xs text-term-dim mt-1 pl-4 font-mono">
                      ID: {item.credentialId}
                    </p>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        </Window>
      </div>
    </section>
  );
}
