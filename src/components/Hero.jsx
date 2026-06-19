import { motion } from "framer-motion";
import { Prompt, Cursor } from "./TermUI";
import HeroWarp from "./HeroWarp";

// ── ./init.sh boot lines (mirrors the loader's userland boot) ──────────
const initLines = [
  { tag: "OK", text: "mounting /dev/brain ............... done" },
  { tag: "OK", text: "loading identity ................. Mehreen Mallick Fiona" },
  { tag: "OK", text: "role ............................. software engineer && AI" },
  { tag: "OK", text: "focus ............................ AI engineering · applied ML" },
  { tag: "OK", text: "location ......................... Dhaka, BD (UTC+6)" },
];

export default function Hero() {
  const go = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
    >
      <HeroWarp />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        {/* ./init.sh boot */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="font-mono text-xs sm:text-sm space-y-0.5 mb-6"
        >
          <Prompt command="./init.sh --portfolio" />
          {initLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: 0.15 + i * 0.12 }}
              className="text-term-dim"
            >
              <span className="text-accent text-glow">[ {line.tag} ]</span>{" "}
              <span className="whitespace-pre-wrap">{line.text}</span>
            </motion.div>
          ))}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.15 + initLines.length * 0.12 }}
            className="text-accent text-glow pt-1"
          >
            ready.
          </motion.p>
        </motion.div>

        {/* whoami */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.15 + (initLines.length + 1) * 0.12 }}
          className="text-xs sm:text-sm mb-6"
        >
          <Prompt command="whoami" />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-mono font-extrabold tracking-tight leading-[0.95] text-term-fg mb-5"
        >
          <span className="block text-4xl sm:text-6xl md:text-7xl text-accent text-glow-strong">
            MEHREEN MALLICK<br className="hidden sm:block" /> FIONA
          </span>
          <span className="block text-lg sm:text-2xl md:text-3xl mt-4 text-term-fg">
            <span className="text-term-dim">&gt; </span>
            software.engineer
            <span className="text-term-cyan"> &amp;&amp; </span>
            ai
            <span className="text-term-cyan"> &amp;&amp; </span>
            researcher
            <Cursor className="ml-1" />
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          className="max-w-2xl text-sm sm:text-base text-term-dim leading-relaxed mb-10"
        >
          <span className="text-term-line2"># </span>
          Curiosity is how I work — I learn fast and build faster. Full-stack engineer
          diving deep into <span className="text-accent">AI</span>,{" "}
          <span className="text-accent">machine learning</span>, and{" "}
          <span className="text-accent">production systems</span> — always experimenting,
          always shipping.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => go(e, "#projects")}
            className="group inline-flex items-center gap-2 px-5 py-2.5 border border-accent-dim rounded text-accent hover:bg-accent-soft hover:shadow-glow transition-all text-sm"
          >
            <span className="text-term-dim group-hover:text-accent">$</span>
            cd ./projects
            <span className="text-term-dim group-hover:text-accent">→</span>
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 border border-term-line rounded text-term-fg hover:border-accent-dim hover:text-accent transition-all text-sm"
          >
            <span className="text-term-dim group-hover:text-accent">$</span>
            wget resume.pdf
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-term-dim text-xs font-mono flex flex-col items-center gap-1"
        aria-hidden="true"
      >
        <span>scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
        >
          ▼
        </motion.span>
      </motion.div>
    </section>
  );
}
