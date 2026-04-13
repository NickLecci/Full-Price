"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
  rotation: number;
  rotSpeed: number;
  type: "star" | "dot";
}

const COLORS = ["#ffffff", "#03A4EF", "#38bdf8", "#bae6fd", "#e0f2fe", "#7dd3fc"];

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const outerX = Math.cos(a) * r;
    const outerY = Math.sin(a) * r;
    const innerX = Math.cos(a + Math.PI / 4) * (r * 0.3);
    const innerY = Math.sin(a + Math.PI / 4) * (r * 0.3);
    if (i === 0) ctx.moveTo(outerX, outerY);
    else ctx.lineTo(outerX, outerY);
    ctx.lineTo(innerX, innerY);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);
      lastPos.current = { x: e.clientX, y: e.clientY };

      const count = Math.min(Math.floor(speed / 4) + 1, 5);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const v = Math.random() * 1.8 + 0.4;
        particles.current.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * v * 0.6,
          vy: Math.sin(angle) * v - 0.8,
          life: 1,
          size: Math.random() * 4 + 1.5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.2,
          type: Math.random() > 0.4 ? "star" : "dot",
        });
      }
      if (particles.current.length > 300) {
        particles.current = particles.current.slice(-300);
      }
    };

    window.addEventListener("mousemove", onMouseMove);

    let last = 0;
    const animate = (t: number) => {
      const delta = Math.min((t - last) / 16, 3);
      last = t;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current = particles.current.filter((p) => p.life > 0.01);

      for (const p of particles.current) {
        p.life -= 0.025 * delta;
        p.x += p.vx * delta;
        p.y += p.vy * delta;
        p.vy += 0.04 * delta;
        p.rotation += p.rotSpeed * delta;

        const alpha = Math.max(0, p.life);
        ctx.save();
        ctx.globalAlpha = alpha * alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;

        if (p.type === "star") {
          drawStar(ctx, p.x, p.y, p.size * alpha, p.rotation);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, (p.size * 0.6) * alpha, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
