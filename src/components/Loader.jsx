import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Prompt, Cursor } from "./TermUI";
import { sfx } from "../utils/soundEffects";

// ── Phase 1: POST / BIOS check ───────────────────────────────────────
const biosLines = [
  "PHOSPHOR BIOS v2.0.26 — (c) fiona systems",
  "",
  "Detecting CPU ............ cortex-x · 8 threads  [ OK ]",
  "Memory test .............. 65536K available       [ OK ]",
  "Mounting /dev/portfolio .. ext4 clean             [ OK ]",
  "Loading kernel modules ... react · tailwind · fx  [ OK ]",
];

// ── Phase 2: userland boot (./init.sh) ───────────────────────────────
const initLines = [
  { tag: "OK", text: "mounting /dev/brain ............... done" },
  { tag: "OK", text: "loading identity ................. Mehreen Mallick Fiona" },
  { tag: "OK", text: "role ............................. software engineer && AI" },
  { tag: "OK", text: "focus ............................ AI engineering · applied ML" },
  { tag: "OK", text: "location ......................... Dhaka, BD (UTC+6)" },
];

const FILLED = "█";
const EMPTY = "░";
const BAR_LEN = 28;

export default function Loader({ onDone }) {
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState(1);
  const [pct, setPct] = useState(0);
  const [biosVisible, setBiosVisible] = useState(0);
  const [initVisible, setInitVisible] = useState(0);
  const [showReady, setShowReady] = useState(false);
  const done = useRef(false);

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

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
    return () => window.removeEventListener("keydown", onKey);
  }, [started]);

  // Phase 1 — progress bar + BIOS lines
  useEffect(() => {
    if (!started || phase !== 1) return;

    if (reduceMotion) {
      setBiosVisible(biosLines.length);
      setPct(100);
      const t = setTimeout(() => setPhase(2), 150);
      return () => clearTimeout(t);
    }

    const total = 1500;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(100, Math.round(((now - start) / total) * 100));
      setPct(p);
      setBiosVisible(Math.ceil((p / 100) * biosLines.length));
      if (p % 15 === 0 && p > 0) sfx.keystroke(); // Typewriter effect every 15%
      if (p < 100) raf = requestAnimationFrame(tick);
      else {
        sfx.success(); // Sound on loader finish
        setTimeout(() => setPhase(2), 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, phase, reduceMotion]);

  // Phase 2 — reveal ./init.sh boot lines one by one
  useEffect(() => {
    if (phase !== 2) return;

    if (reduceMotion) {
      setInitVisible(initLines.length);
      setShowReady(true);
      const t = setTimeout(() => onDone?.(), 250);
      return () => clearTimeout(t);
    }

    const timers = [];
    initLines.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setInitVisible(i + 1);
          sfx.keystroke(700 + Math.random() * 100); // Random typewriter pitch
        }, 250 + i * 180)
      );
    });
    const readyAt = 250 + initLines.length * 180 + 150;
    timers.push(setTimeout(() => setShowReady(true), readyAt));
    timers.push(
      setTimeout(() => {
        if (!done.current) {
          done.current = true;
          onDone?.();
        }
      }, readyAt + 650)
    );
    return () => timers.forEach(clearTimeout);
  }, [phase, reduceMotion, onDone]);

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
            className="block w-full text-left text-accent text-glow animate-pulse focus:outline-none"
            aria-label="Press any key or click to boot"
          >
            &gt; press any key to boot
            <span className="cursor ml-1 align-baseline" />
          </button>
        )}

        {/* ── Phase 1: BIOS ─────────────────────────────────── */}
        {started && phase === 1 && (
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

        {/* ── Phase 2: ./init.sh boot ───────────────────────── */}
        {started && phase === 2 && (
          <div className="space-y-0.5 min-h-[10rem]">
            <Prompt command="./init.sh --portfolio" />
            {initLines.slice(0, initVisible).map((line, i) => (
              <div key={i} className="text-term-dim">
                <span className="text-accent">[ {line.tag} ]</span>{" "}
                <span className="whitespace-pre-wrap">{line.text}</span>
              </div>
            ))}
            {showReady ? (
              <p className="text-accent text-glow pt-1">
                ready.<span className="cursor ml-1 align-baseline" />
              </p>
            ) : (
              initVisible >= initLines.length && (
                <span className="cursor align-baseline" />
              )
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
