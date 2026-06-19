import { useState, useEffect } from "react";
import { sfx } from "../utils/soundEffects";

const navLinks = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "experience", href: "#experience" },
  { label: "project", href: "#projects" },
  { label: "awards", href: "#achievements" },
  { label: "research", href: "#research" },
  { label: "blog", href: "#blog" },
  { label: "videos", href: "#videos" },
  { label: "contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pink, setPink] = useState(false);
  const [muted, setMuted] = useState(sfx.muted);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("phosphor-pink", pink);
    root.classList.toggle("phosphor-green", !pink);

    // Recolor the favicon to match the active phosphor theme. SVG favicons
    // ignore page CSS, so green uses the static file and pink swaps in a
    // tinted data-URI generated from it.
    const link = document.querySelector("link[rel='icon']");
    if (!link) return;
    if (!pink) {
      link.href = "/favicon.svg";
      return;
    }
    fetch("/favicon.svg")
      .then((r) => r.text())
      .then((svg) => {
        link.href =
          "data:image/svg+xml," +
          encodeURIComponent(svg.replace(/#1b894e/g, "#f472b6"));
      })
      .catch(() => {});
  }, [pink]);

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    sfx.beep(600); // Navigation click sound
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 font-mono transition-colors duration-300 border-b ${
        scrolled
          ? "bg-term-bg/95 backdrop-blur border-term-line"
          : "bg-term-bg/40 backdrop-blur-sm border-transparent"
      }`}
    >
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4 text-sm"
        aria-label="Main navigation"
      >
        {/* Prompt-style logo */}
        <a
          href="#hero"
          onClick={(e) => go(e, "#hero")}
          className="flex items-center gap-1.5 shrink-0 group"
        >
          <span className="text-accent text-glow group-hover:text-accent-strong">
            mehreen
          </span>
          <span className="text-term-dim">@</span>
          <span className="text-term-cyan">fiona</span>
          <span className="text-term-dim hidden sm:inline">:~$</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden min-[1140px]:flex items-center gap-4 text-xs">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={(e) => go(e, href)}
                className="text-term-dim hover:text-accent hover:text-glow transition-colors"
              >
                <span className="text-term-line2">./</span>
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: clock + phosphor toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden lg:inline text-term-dim tabular-nums text-xs">
            {clock}
          </span>
          <button
            onClick={() => {
              setPink((p) => !p);
              sfx.easteregg(); // Easter egg sound on phosphor toggle
            }}
            aria-label={pink ? "Switch to green phosphor" : "Switch to pink phosphor"}
            className="flex items-center gap-1.5 px-2 py-1 border border-term-line rounded hover:border-accent-dim transition-colors text-xs"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-glow" aria-hidden="true" />
            <span className="text-term-dim">{pink ? "pink" : "green"}</span>
          </button>

          {/* Sound toggle */}
          <button
            onClick={() => {
              const nowMuted = sfx.toggleMuted();
              setMuted(nowMuted);
              if (!nowMuted) sfx.beep(600); // audible confirmation when enabling
            }}
            aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
            aria-pressed={muted}
            className="flex items-center gap-1.5 px-2 py-1 border border-term-line rounded hover:border-accent-dim transition-colors text-xs"
          >
            <span className="text-accent" aria-hidden="true">{muted ? "♪̶" : "♪"}</span>
            <span className="text-term-dim hidden sm:inline">{muted ? "muted" : "sound"}</span>
          </button>

          {/* Mobile menu button */}
          <button
            className="min-[1140px]:hidden px-2 py-1 border border-term-line rounded text-term-dim hover:text-accent hover:border-accent-dim transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "[ x ]" : "[ ≡ ]"}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="min-[1140px]:hidden border-t border-term-line bg-term-bg/95 backdrop-blur px-6 py-4">
          <ul className="flex flex-col gap-3 text-sm">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={(e) => go(e, href)}
                  className="text-term-dim hover:text-accent transition-colors"
                >
                  <span className="text-term-line2">./</span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
