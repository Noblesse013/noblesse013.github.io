import { motion } from "framer-motion";
import { CommandHeader } from "./TermUI";
import { videos, channelUrl } from "../data/videos";

function videoUrl(v) {
  const base = `https://www.youtube.com/watch?v=${v.id}`;
  return v.playlistId ? `${base}&list=${v.playlistId}` : base;
}

export default function Videos() {
  return (
    <section id="videos" className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <CommandHeader command="mpv ~/videos/ --top 3" comment="explainers from my channel, Learn with Fio" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v, i) => (
            <motion.a
              key={v.id}
              href={videoUrl(v)}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="group flex flex-col border border-term-line rounded-lg bg-term-surface/70 overflow-hidden hover:border-accent-dim transition-colors"
            >
              {/* Card header bar — mimics a terminal window chrome */}
              <div className="px-3 py-1.5 border-b border-term-line bg-term-surface2 flex items-center justify-between font-mono text-[0.65rem]">
                <span className="text-term-line2">video_{String(i + 1).padStart(2, "0")}.mp4</span>
                {v.playlistId ? (
                  <span className="text-term-amber">series</span>
                ) : (
                  <span className="text-term-dim">▶ youtube</span>
                )}
              </div>

              <div className="p-4 font-mono flex flex-col gap-3 flex-1">
                <span
                  className="flex items-center justify-center w-11 h-11 rounded-full bg-term-surface2 border border-accent-dim text-accent text-glow group-hover:scale-110 group-hover:bg-term-bg transition"
                  aria-hidden="true"
                >
                  <span className="ml-0.5 leading-none">▶</span>
                </span>

                <p className="text-sm sm:text-base text-accent group-hover:text-glow font-medium leading-snug line-clamp-2">
                  {v.title}
                </p>

                <p className="mt-auto text-[0.7rem] text-term-dim">
                  <span className="text-term-cyan">[{v.tag.toLowerCase()}]</span>
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-6 text-center font-mono text-xs">
          <a href={channelUrl} target="_blank" rel="noopener noreferrer" className="link-accent">
            $ subscribe @learnwithfio →
          </a>
        </div>
      </div>
    </section>
  );
}
