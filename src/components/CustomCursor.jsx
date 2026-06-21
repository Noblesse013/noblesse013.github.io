import { useEffect, useRef, useState } from "react";

// Selectors that should make the cursor switch to its "interactive" state.
const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor="hover"]';

export default function CustomCursor() {
  const wrapRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Only enable on devices with a fine pointer (mouse/trackpad).
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-on");

    const target = { x: -100, y: -100 };
    const cur = { x: -100, y: -100 };
    let visible = false;
    let raf;

    const move = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        if (wrapRef.current) wrapRef.current.style.opacity = "";
      }
      const hovering = Boolean(e.target.closest?.(INTERACTIVE));
      wrapRef.current?.classList.toggle("is-hover", hovering);
    };
    const leave = () => {
      visible = false;
      if (wrapRef.current) wrapRef.current.style.opacity = "0";
    };

    const render = () => {
      // Ease toward the pointer so the butterfly "flies" with a soft lag.
      const dx = (target.x - cur.x) * 0.16;
      const dy = (target.y - cur.y) * 0.16;
      cur.x += dx;
      cur.y += dy;
      // Bank into the direction of travel for a flight feel.
      const tilt = Math.max(-28, Math.min(28, dx * 2.5));
      const el = wrapRef.current;
      if (el) {
        el.style.transform = `translate(${cur.x}px, ${cur.y}px) rotate(${tilt}deg)`;
      }
      raf = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("custom-cursor-on");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="cursor-layer" aria-hidden="true">
      <div ref={wrapRef} className="cursor-butterfly" style={{ opacity: 0 }}>
        <svg viewBox="0 0 64 64" width="34" height="34">
          {/* Left wings — outline only */}
          <g className="wing wing-left">
            <path d="M32 34 C30 24, 22 14, 12 16 C2 18, 4 30, 14 33 C22 35, 30 36, 32 34 Z" />
            <path d="M32 35 C26 37, 16 40, 17 49 C18 56, 26 55, 30 47 C32 43, 32 38, 32 35 Z" />
          </g>
          {/* Right wings — outline only */}
          <g className="wing wing-right">
            <path d="M32 34 C34 24, 42 14, 52 16 C62 18, 60 30, 50 33 C42 35, 34 36, 32 34 Z" />
            <path d="M32 35 C38 37, 48 40, 47 49 C46 56, 38 55, 34 47 C32 43, 32 38, 32 35 Z" />
          </g>
        </svg>
      </div>
    </div>
  );
}
