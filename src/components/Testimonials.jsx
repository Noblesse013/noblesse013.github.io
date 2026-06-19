import { motion } from "framer-motion";
import { CommandHeader } from "./TermUI";
import { testimonials } from "../data/testimonials";

function logTime(i) {
  // Stable fake timestamps for the log aesthetic
  const base = new Date("2026-06-19T09:00:00");
  base.setMinutes(base.getMinutes() - i * 37);
  return base.toISOString().replace("T", " ").slice(0, 19);
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <CommandHeader command="tail -f reviews/*.log" comment="what colleagues & collaborators say" />

        <div className="border border-term-line rounded-lg bg-term-surface/70 overflow-hidden">
          <div className="px-4 py-2 border-b border-term-line bg-term-surface2 font-mono text-xs text-term-dim flex items-center justify-between">
            <span>reviews.log</span>
            <span className="text-accent">● streaming</span>
          </div>

          <div className="p-4 sm:p-6 space-y-5">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="font-mono text-sm"
              >
                <p className="text-xs text-term-dim mb-1.5">
                  <span className="text-term-line2">[{logTime(i)}]</span>{" "}
                  <span className="text-accent">INFO</span>{" "}
                  <span className="text-term-cyan">{t.name.toLowerCase().replace(/[^a-z]/g, "_")}</span>
                </p>
                <div className="flex gap-3">
                  <span className="text-accent shrink-0 select-none">&gt;</span>
                  <div>
                    <p className="text-term-fg leading-relaxed">{t.quote}</p>
                    <p className="text-xs text-term-dim mt-2">
                      — <span className="text-term-fg">{t.name}</span>, {t.title} @ {t.company}
                    </p>
                  </div>
                </div>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
