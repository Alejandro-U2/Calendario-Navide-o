import React, { useEffect, useRef } from "react";

const SPARKLES = [
  { top: "6%", left: "8%", size: 14, dur: "3.5s", delay: "0s" },
  { top: "12%", left: "88%", size: 18, dur: "4.2s", delay: "0.8s" },
  { top: "24%", left: "4%", size: 11, dur: "5s", delay: "1.4s" },
  { top: "28%", left: "94%", size: 15, dur: "3.8s", delay: "0.3s" },
  { top: "45%", left: "3%", size: 16, dur: "4.6s", delay: "1.9s" },
  { top: "52%", left: "96%", size: 12, dur: "3.2s", delay: "0.6s" },
  { top: "68%", left: "6%", size: 13, dur: "4.9s", delay: "1.1s" },
  { top: "76%", left: "91%", size: 17, dur: "3.7s", delay: "2.2s" },
  { top: "88%", left: "12%", size: 12, dur: "4.1s", delay: "0.4s" },
  { top: "92%", left: "84%", size: 15, dur: "4.8s", delay: "1.5s" },
  { top: "18%", left: "26%", size: 10, dur: "4.4s", delay: "1.8s" },
  { top: "15%", left: "73%", size: 11, dur: "3.9s", delay: "0.9s" },
];

const SNOWFLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 3.7 + (i % 5) * 4) % 98}%`,
  size: 4 + (i % 4) * 2.5,
  dur: `${8 + (i % 7) * 2}s`,
  delay: `-${(i * 1.1) % 9}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (15 + (i % 4) * 10)}px`,
  opacity: 0.3 + (i % 4) * 0.15,
}));

export function BackgroundSparkles({ snowEnabled }) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {SPARKLES.map((s, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            "--dur": s.dur,
            "--delay": s.delay,
          }}
          className="absolute sparkle-twinkle text-xmas-gold"
          fill="currentColor"
        >
          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
        </svg>
      ))}

      {snowEnabled &&
        SNOWFLAKES.map((flake, idx) => (
          <span
            key={`snow-${idx}`}
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              "--fall-dur": flake.dur,
              "--fall-delay": flake.delay,
              "--drift": flake.drift,
              "--snow-opacity": flake.opacity,
            }}
            className="absolute top-0 rounded-full bg-cream/90 snowflake-fall blur-[0.3px]"
          />
        ))}
    </div>
  );
}

// Confeti en Canvas disparado al abrir un regalo nuevo
export function ConfettiBurst({ burstKey, isSpecial }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!burstKey) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const palette = isSpecial
      ? ["#FACC15", "#EAB308", "#F7F1E1", "#C82828", "#34A08C"]
      : ["#E5B85C", "#F7F1E1", "#C82828", "#34A08C", "#F4B8B0"];

    const count = isSpecial ? 110 : 55;
    const particles = Array.from({ length: count }, () => ({
      x: canvas.width * (0.3 + Math.random() * 0.4),
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 14,
      vy: -6 - Math.random() * 10,
      size: 5 + Math.random() * 6,
      color: palette[Math.floor(Math.random() * palette.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      life: 1,
    }));

    let rafId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34; // gravedad
        p.vx *= 0.99;
        p.rotation += p.vr;
        p.life -= 0.013;

        if (p.life > 0 && p.y < canvas.height + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      }

      if (alive) {
        rafId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [burstKey, isSpecial]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      aria-hidden="true"
    />
  );
}
