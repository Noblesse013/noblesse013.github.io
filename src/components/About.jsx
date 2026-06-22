import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { CommandHeader, Window } from "./TermUI";

const paragraphs = [
  "I'm a software engineer based in Dhaka, Bangladesh, studying Computer Science at BRAC University and working at the intersection of software and AI. I like the feedback loop between building systems and figuring out why they behave the way they do.",
  "Right now I'm an AI Engineer at NorthAxis, where I take ideas from prototype to production — building models and wiring them into real services. Before that I was a Software Engineering Fellow at Headstarter, shipping full-stack projects on a weekly cadence.",
  "I'm drawn to problems where engineering rigor meets applied machine learning: reliable pipelines, measurable results, and tools that are genuinely useful. I care about correctness, clarity, and continuous growth.",
];

const links = [
  { label: "github", href: "https://github.com/Noblesse013", icon: Github, val: "github.com/Noblesse013" },
  { label: "linkedin", href: "https://www.linkedin.com/in/mehreen-mallick-fiona/", icon: Linkedin, val: "in/mehreen-mallick-fiona" },
  { label: "email", href: "mailto:mhfiona1309@gmail.com", icon: ExternalLink, val: "mhfiona1309@gmail.com" },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <CommandHeader command="cat about.md" comment="who I am, in plaintext" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
        >
          <Window title="about.md — README" bodyClassName="!p-0">
            <div className="grid md:grid-cols-[200px_1fr]">
              {/* ASCII avatar panel */}
              <div className="p-6 border-b md:border-b-0 md:border-r border-term-line flex flex-col items-center gap-3">
                <div
                  role="img"
                  aria-label="Mehreen Mallick Fiona"
                  className="w-32 h-32 rounded border border-term-line shadow-glow bg-term-bg flex flex-col items-center justify-center font-mono text-term-cyan select-none"
                  style={{ textShadow: "0 0 8px rgba(86, 199, 214, 0.5)" }}
                >
                  <span className="text-2xl leading-none">&gt;_</span>
                  <span className="text-3xl font-extrabold tracking-wide mt-1">M.F</span>
                </div>
                <div className="text-center text-xs font-mono">
                  <p className="text-accent text-glow">M. Fiona</p>
                  <p className="text-term-dim mt-1">software · ai · researcher</p>
                  <p className="text-term-dim">~/dhaka</p>
                </div>
              </div>

              {/* Markdown body */}
              <div className="p-6">
                <p className="font-mono text-accent text-lg mb-1"># Mehreen Mallick Fiona</p>
                <p className="font-mono text-term-dim text-xs mb-5">
                  &gt; building things that matter, understanding why they work
                </p>
                <div className="space-y-4 text-sm text-term-fg leading-relaxed">
                  {paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-term-line">
                  <p className="text-xs text-term-dim mb-3">## links</p>
                  <ul className="space-y-2 text-sm">
                    {links.map(({ label, href, icon: Icon, val }) => (
                      <li key={label} className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5 text-term-dim shrink-0" />
                        <span className="text-term-dim w-20 shrink-0">[{label}]</span>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-accent break-all"
                        >
                          {val}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Window>
        </motion.div>
      </div>
    </section>
  );
}
