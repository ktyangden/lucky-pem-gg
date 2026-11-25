import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  vRot: number;
  tilt: number;
  vTilt: number;
  opacity: number;
  shape: "rect" | "ribbon" | "circle";
}

const PALETTE = [
  "#f5c542",
  "#d97706",
  "#b91c1c",
  "#ef4444",
  "#10b981",
  "#0ea5e9",
  "#ec4899",
  "#fde047",
];

function spawnWave(width: number, height: number, count: number): Particle[] {
  const particles: Particle[] = [];
  const origins = [
    { x: width * 0.15, y: height * 0.72, angleMin: -1.25, angleMax: -0.45 },
    { x: width * 0.85, y: height * 0.72, angleMin: -2.69, angleMax: -1.89 },
    { x: width * 0.5, y: height * 0.3, angleMin: -Math.PI, angleMax: 0 },
  ];

  for (let i = 0; i < count; i++) {
    const origin = origins[i % origins.length] ?? origins[0]!;
    const angle = origin.angleMin + Math.random() * (origin.angleMax - origin.angleMin);
    const speed = 7 + Math.random() * 14;
    const color = PALETTE[i % PALETTE.length] ?? "#f5c542";
    const roll = Math.random();
    const shape: Particle["shape"] = roll < 0.55 ? "rect" : roll < 0.85 ? "ribbon" : "circle";

    particles.push({
      x: origin.x + (Math.random() - 0.5) * 40,
      y: origin.y + (Math.random() - 0.5) * 30,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      w: shape === "ribbon" ? 6 + Math.random() * 4 : 8 + Math.random() * 7,
      h: shape === "ribbon" ? 16 + Math.random() * 10 : 6 + Math.random() * 6,
      color,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.24,
      tilt: Math.random() * Math.PI,
      vTilt: 0.08 + Math.random() * 0.14,
      opacity: 1,
      shape,
    });
  }

  return particles;
}

export function ConfettiBurst({ burstKey }: { burstKey: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (burstKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = spawnWave(window.innerWidth, window.innerHeight, 180);
    const secondWaveTimer = window.setTimeout(() => {
      particles.push(...spawnWave(window.innerWidth, window.innerHeight, 110));
    }, 320);

    let frameId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;

      for (const p of particles) {
        p.vy += 0.28;
        p.vx *= 0.988;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.tilt += p.vTilt;

        if (p.y > window.innerHeight * 0.82) {
          p.opacity = Math.max(0, p.opacity - 0.025);
        }
        if (p.opacity <= 0.01 || p.y > window.innerHeight + 60) continue;
        alive++;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.cos(p.tilt));
        ctx.fillStyle = p.color;

        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }

      if (alive > 0) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(secondWaveTimer);
      window.removeEventListener("resize", resize);
    };
  }, [burstKey]);

  if (burstKey === 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] h-screen w-screen"
    />
  );
}