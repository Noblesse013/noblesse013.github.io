import { motion } from "framer-motion";
import { CommandHeader, Window, Tag } from "./TermUI";
import { achievements } from "../data/achievements";
import { sfx } from "../utils/soundEffects";

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <CommandHeader
          command="ls -l ~/.local/share/achievements"
          comment="awards, recognition & open-source contributions"
        />

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-3 items-stretch">
          {achievements.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              onMouseEnter={() => sfx.hover()}
            >
              <Window
                title={a.program}
                className="h-full"
                bodyClassName="flex flex-col gap-3 h-full"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl leading-none shrink-0" aria-hidden="true">
                    {a.badge}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-sm text-accent text-glow">{a.title}</p>
                    <p className="font-mono text-xs text-term-dim mt-0.5">
                      {a.issuer} · <span className="text-term-amber">{a.year}</span>
                    </p>
                  </div>
                </div>

                {a.stat && (
                  <div className="flex items-baseline gap-2 border border-accent-dim/60 rounded bg-accent/5 px-3 py-2">
                    <span className="font-mono text-2xl font-bold text-accent text-glow tabular-nums leading-none">
                      {a.stat.value}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-term-dim">
                      {a.stat.label}
                    </span>
                  </div>
                )}

                <p className="text-sm text-term-fg leading-relaxed">{a.description}</p>

                {a.link && (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-term-cyan hover:text-accent hover:text-glow transition-colors"
                  >
                    → {a.linkLabel}
                  </a>
                )}

                {a.tags && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {a.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                )}
              </Window>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
