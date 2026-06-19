import { useRef, useEffect } from "react";

// Warp-speed starfield: stars accelerate outward from the center, leaving
// streaks — reads as traveling forward through space/time. Pure canvas.
export default function HeroWarp() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // Pull the active theme accent so it matches green/amber themes.
    const accent =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim() || "#4ade80";

    let w, h, cx, cy, dpr;
    const STAR_COUNT = 320;
    const SPEED = 0.0025; // forward velocity (fraction of depth per frame)
    let stars = [];
    let raf;

    const rand = (min, max) => min + Math.random() * (max - min);

    const spawn = () => ({
      x: rand(-1, 1), // normalized plane coords
      y: rand(-1, 1),
      z: rand(0.1, 1), // depth: 1 = far, ~0 = at the camera
      pz: 0, // previous projected radius factor (for streaks)
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      cx = w / 2;
      cy = h / 2;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      stars = Array.from({ length: STAR_COUNT }, spawn);
    };

    const project = (s) => {
      const k = (Math.min(w, h) * 0.5) / s.z;
      return { sx: cx + s.x * k, sy: cy + s.y * k, k };
    };

    const draw = (motion) => {
      // Trail fade — leaves faint streaks instead of clearing fully.
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.fillRect(0, 0, w, h);

      for (const s of stars) {
        const prev = project(s);

        if (motion) {
          s.z -= SPEED;
          if (s.z <= 0.04) {
            Object.assign(s, spawn(), { z: 1 });
            continue;
          }
        }

        const cur = project(s);
        const depth = 1 - s.z; // 0 (far) -> 1 (near)
        const size = Math.max(0.4, depth * 2.2);
        const alpha = Math.min(1, 0.15 + depth * 0.9);

        // off-screen cull
        if (cur.sx < -50 || cur.sx > w + 50 || cur.sy < -50 || cur.sy > h + 50)
          continue;

        ctx.strokeStyle = accent;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(prev.sx, prev.sy);
        ctx.lineTo(cur.sx, cur.sy);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    resize();
    init();

    if (reduceMotion) {
      // Single calm frame, no animation.
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, h);
      draw(false);
      const onResizeStatic = () => {
        resize();
        init();
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, w, h);
        draw(false);
      };
      window.addEventListener("resize", onResizeStatic);
      return () => window.removeEventListener("resize", onResizeStatic);
    }

    const loop = () => {
      draw(true);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => {
      resize();
      init();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* Vignette + fade so text stays readable and edges blend into the page */}
      <div className="absolute inset-0 bg-gradient-to-b from-term-bg/40 via-term-bg/20 to-term-bg pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, var(--color-term-bg, #070a07) 95%)",
        }}
      />
    </div>
  );
}
