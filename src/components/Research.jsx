import { useState } from "react";
import { motion } from "framer-motion";
import { CommandHeader } from "./TermUI";
import { papers } from "../data/papers";

// Derive a BibTeX-style citation key + entry type from the paper data.
function citeKey(paper) {
  const last = paper.authors[0].split(" ").pop().toLowerCase();
  const year = (paper.venue.match(/\d{4}/) || ["20xx"])[0];
  const word = paper.title.split(" ")[0].toLowerCase().replace(/[^a-z]/g, "");
  return `${last}${year}${word}`;
}
function entryType(venue) {
  return /journal|transactions|ieee/i.test(venue) ? "article" : "inproceedings";
}

function Field({ name, children, last }) {
  return (
    <div className="flex">
      <span className="text-term-cyan w-24 sm:w-28 shrink-0">{name}</span>
      <span className="text-term-dim mr-1">=</span>
      <span className="text-term-fg">
        <span className="text-term-dim">{"{"}</span>
        {children}
        <span className="text-term-dim">{last ? "}" : "},"}</span>
      </span>
    </div>
  );
}

function PaperEntry({ paper, index }) {
  const [open, setOpen] = useState(false);
  const key = citeKey(paper);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="border border-term-line rounded-lg bg-term-surface/70 overflow-hidden hover:border-accent-dim transition-colors"
    >
      <div className="px-4 py-2 border-b border-term-line bg-term-surface2 flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-term-dim truncate">
          references.bib : <span className="text-accent">@{key}</span>
        </span>
        {paper.citations > 0 && (
          <span className="font-mono text-[0.65rem] text-term-amber shrink-0">
            cited × {paper.citations}
          </span>
        )}
      </div>

      <div className="p-4 sm:p-5 font-mono text-xs sm:text-[0.8rem] leading-relaxed overflow-x-auto">
        <p>
          <span className="text-term-violet">@{entryType(paper.venue)}</span>
          <span className="text-term-dim">{"{"}</span>
          <span className="text-accent">{key}</span>
          <span className="text-term-dim">,</span>
        </p>
        <div className="pl-4 sm:pl-6 space-y-0.5 my-1">
          <Field name="title">{paper.title}</Field>
          <Field name="author">{paper.authors.map((a, i) => (
            <span key={i}>
              <span className={a === "Mehreen Mallick Fiona" ? "text-accent text-glow" : ""}>{a}</span>
              {i < paper.authors.length - 1 && <span className="text-term-dim"> and </span>}
            </span>
          ))}</Field>
          <Field name="booktitle">{paper.venue}</Field>
          <Field name="citations" last>{paper.citations}</Field>
        </div>
        <p className="text-term-dim">{"}"}</p>
      </div>

      {/* Abstract + links */}
      <div className="px-4 sm:px-5 pb-4 sm:pb-5">
        {paper.abstract && (
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="font-mono text-xs text-term-dim hover:text-accent transition-colors"
          >
            $ {open ? "abstract --hide" : "abstract --show"}
          </button>
        )}
        {open && paper.abstract && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-3 text-sm text-term-fg leading-relaxed border-l-2 border-accent-dim pl-3"
          >
            {paper.abstract}
          </motion.p>
        )}

        <div className="flex flex-wrap gap-4 mt-4 font-mono text-xs">
          {paper.pdfUrl && (
            <a href={paper.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-term-dim hover:text-accent transition-colors">
              [pdf]
            </a>
          )}
          {paper.doiUrl && (
            <a href={paper.doiUrl} target="_blank" rel="noopener noreferrer" className="text-term-dim hover:text-accent transition-colors">
              [doi]
            </a>
          )}
          {paper.ieeeUrl && (
            <a href={paper.ieeeUrl} target="_blank" rel="noopener noreferrer" className="text-term-dim hover:text-accent transition-colors">
              [ieee]
            </a>
          )}
          {paper.scholarUrl && (
            <a href={paper.scholarUrl} target="_blank" rel="noopener noreferrer" className="text-term-dim hover:text-accent transition-colors">
              [scholar]
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Research() {
  return (
    <section id="research" className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <CommandHeader command="bibtex --list references.bib" comment="peer-reviewed work in deep learning & climate variability" />
        <div className="space-y-5">
          {papers.map((paper, i) => (
            <PaperEntry key={paper.id} paper={paper} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
