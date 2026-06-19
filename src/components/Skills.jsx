import { motion } from "framer-motion";
import { CommandHeader, Window } from "./TermUI";
import { skills } from "../data/skills";

// ASCII mascot for the neofetch-style readout
const asciiLogo = String.raw`
 _____ ___ ___
|  ___|_ _/ _ \
| |_   | | | | |
|  _|  | | |_| |
|_|   |___\___/
   ~ fiona ~
   v2.0.26
`;

const meta = [
  ["host", "mehreenfiona.dev"],
  ["role", "ai engineer"],
  ["shell", "bash · zsh"],
  ["editor", "vim · vscode"],
  ["os", "linux · macos"],
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <CommandHeader command="neofetch --stack" comment="tools I actually reach for — no vanity bars" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
        >
          <Window title="neofetch">
            <div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-8">
              {/* ASCII + meta */}
              <div className="shrink-0">
                <pre className="text-accent text-glow text-xs leading-tight whitespace-pre overflow-x-auto">
                  {asciiLogo}
                </pre>
                <div className="mt-3 space-y-1 text-xs font-mono">
                  {meta.map(([k, v]) => (
                    <div key={k}>
                      <span className="text-accent">{k}</span>
                      <span className="text-term-dim">: </span>
                      <span className="text-term-fg">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skill groups as key: pills */}
              <div className="space-y-5">
                {skills.map((group, gi) => (
                  <div key={group.category}>
                    <p className="text-xs font-mono text-accent mb-2">
                      <span className="text-term-dim">~/</span>
                      {group.category.toLowerCase().replace(/ & | /g, "_")}
                      <span className="text-term-dim"> ({group.items.length})</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill, si) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.2, delay: gi * 0.05 + si * 0.02 }}
                          className="px-2.5 py-1 text-xs font-mono text-term-fg border border-term-line rounded bg-term-surface2 hover:border-accent-dim hover:text-accent transition-colors"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Window>
        </motion.div>
      </div>
    </section>
  );
}
