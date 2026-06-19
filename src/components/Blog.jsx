import { motion } from "framer-motion";
import { CommandHeader } from "./TermUI";
import { blogPosts } from "../data/blogPosts";

const tagPerm = {
  Research: "-rw-r--r--",
  Engineering: "-rwxr-xr-x",
  Tutorial: "-rw-rw-r--",
};

function slug(title) {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 28) + ".md"
  );
}
function sizeFromRead(read) {
  const min = parseInt(read, 10) || 5;
  return `${(min * 1.3).toFixed(1)}k`;
}

export default function Blog() {
  return (
    <section id="blog" className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <CommandHeader command="ls -lh ~/blog" comment="notes on research, engineering & the overlap" />

        <div className="border border-term-line rounded-lg bg-term-surface/70 overflow-hidden">
          <div className="px-4 py-2 border-b border-term-line bg-term-surface2 font-mono text-xs text-term-dim flex items-center justify-between">
            <span>total {blogPosts.length}</span>
            <a href="https://rosiechan.hashnode.dev" target="_blank" rel="noopener noreferrer" className="link-accent">
              cd ~/blog/all →
            </a>
          </div>

          <div className="p-3 sm:p-4 font-mono text-xs sm:text-sm overflow-x-auto">
            <ul className="min-w-[34rem] sm:min-w-0">
              {blogPosts.map((post, i) => (
                <motion.li
                  key={post.id}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.25, delay: i * 0.05 }}
                >
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block py-2.5 px-2 rounded hover:bg-term-surface2 transition-colors"
                  >
                    <span className="flex items-baseline gap-2 min-w-0">
                      <span className="text-accent shrink-0 select-none">&gt;</span>
                      <span className="text-accent group-hover:text-glow font-medium text-sm sm:text-base leading-snug">
                        {post.title}
                      </span>
                    </span>
                    <span className="mt-1 pl-5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[0.7rem] text-term-dim">
                      <span className="hidden sm:inline">{tagPerm[post.tag] ?? "-rw-r--r--"}</span>
                      <span className="text-term-amber tabular-nums">{sizeFromRead(post.readTime)}</span>
                      <span className="text-term-cyan">[{post.tag.toLowerCase()}]</span>
                      <span className="truncate text-term-line2">{slug(post.title)}</span>
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
