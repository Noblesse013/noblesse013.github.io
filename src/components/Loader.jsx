import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { sfx } from "../utils/soundEffects";

// ── POST / BIOS check ────────────────────────────────────────────────
const biosLines = [
  "PHOSPHOR BIOS v2.0.26 — (c) fiona systems",
  "",
  "Detecting CPU ............ cortex-x · 8 threads  [ OK ]",
  "Memory test .............. 65536K available       [ OK ]",
  "Mounting /dev/portfolio .. ext4 clean             [ OK ]",
  "Loading kernel modules ... react · tailwind · fx  [ OK ]",
];

const FILLED = "█";
const EMPTY = "░";
const BAR_LEN = 28;

export default function Loader({ onDone }) {
  const [started, setStarted] = useState(false);
  const [pct, setPct] = useState(0);
  const [biosVisible, setBiosVisible] = useState(0);
  const done = useRef(false);

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const finish = () => {
    if (done.current) return;
    done.current = true;
    try {
      localStorage.setItem("has-booted", "1");
    } catch {
      /* storage unavailable — boot normally next time */
    }
    onDone?.();
  };

  // Phase 0 — wait for a gesture, which both starts the boot AND unlocks
  // audio (browsers keep AudioContext suspended until the user interacts).
  const begin = () => {
    if (started) return;
    sfx.resumeAudioContext();
    setStarted(true);
  };

  useEffect(() => {
    if (started) return;
    const onKey = () => begin();
    window.addEventListener("keydown", onKey);

    // Don't make the gate a wall: returning visitors boot instantly, and
    // first-timers auto-boot shortly so nobody is stuck on "press any key".
    // Audio still unlocks lazily on the first real gesture (see soundEffects).
    const seen =
      typeof localStorage !== "undefined" &&
      localStorage.getItem("has-booted") === "1";
    const autoStart = setTimeout(begin, seen ? 0 : 900);

    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(autoStart);
    };
  }, [started]);

  // BIOS — progress bar + lines, then hand off to the page
  useEffect(() => {
    if (!started) return;

    if (reduceMotion) {
      setBiosVisible(biosLines.length);
      setPct(100);
      const t = setTimeout(finish, 250);
      return () => clearTimeout(t);
    }

    const total = 1500;
    const start = performance.now();
    let raf;
    let endTimer;
    const tick = (now) => {
      const p = Math.min(100, Math.round(((now - start) / total) * 100));
      setPct(p);
      setBiosVisible(Math.ceil((p / 100) * biosLines.length));
      if (p % 15 === 0 && p > 0) sfx.keystroke(); // Typewriter effect every 15%
      if (p < 100) raf = requestAnimationFrame(tick);
      else {
        sfx.success(); // Sound on loader finish
        endTimer = setTimeout(finish, 500);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(endTimer);
    };
  }, [started, reduceMotion]);

  const filled = Math.round((pct / 100) * BAR_LEN);
  const bar = FILLED.repeat(filled) + EMPTY.repeat(BAR_LEN - filled);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[300] bg-term-bg flex items-center justify-center px-6"
      role="status"
      aria-label="Loading portfolio"
      onClick={begin}
    >
      <div className="w-full max-w-xl font-mono text-xs sm:text-sm">
        {/* Big phosphor mark */}
        <pre className="text-accent text-glow-strong text-[0.5rem] sm:text-xs leading-none mb-6 select-none overflow-x-auto">
{String.raw` _____ ___  ___   _   _      _
|  ___|_ _|/ _ \ | \ | |   / \
| |_   | || | | ||  \| |  / _ \
|  _|  | || |_| || |\  | / ___ \
|_|   |___|\___/ |_| \_|/_/   \_\
`}
        </pre>

        {/* ── Phase 0: boot gate (also unlocks audio) ──────────── */}
        {!started && (
          <button
            type="button"
            onClick={begin}
            className="block w-full text-left text-accent text-glow animate-pulse rounded"
            aria-label="Press any key or click to boot"
          >
            &gt; press any key to boot
            <span className="cursor ml-1 align-baseline" />
          </button>
        )}

        {/* ── BIOS ─────────────────────────────────────────────── */}
        {started && (
          <>
            <div className="space-y-0.5 min-h-[7rem]">
              {biosLines.slice(0, biosVisible).map((line, i) => (
                <div key={i} className="text-term-dim whitespace-pre-wrap">
                  {line.includes("[ OK ]") ? (
                    <>
                      {line.replace("[ OK ]", "")}
                      <span className="text-accent">[ OK ]</span>
                    </>
                  ) : i === 0 ? (
                    <span className="text-term-fg">{line}</span>
                  ) : (
                    line || " "
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5 text-accent">
              <span className="text-term-dim">[</span>
              <span className="text-glow">{bar}</span>
              <span className="text-term-dim">]</span>
              <span className="ml-3 text-term-fg tabular-nums">
                {String(pct).padStart(3, " ")}%
              </span>
            </div>
            <p className="mt-2 text-term-dim">
              booting<span className="cursor ml-1 align-baseline" />
            </p>
          </>
        )}
      </div>
    </motion.div>
  );
}
