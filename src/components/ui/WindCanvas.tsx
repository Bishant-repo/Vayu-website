import { useEffect, useRef } from 'react';

interface StreamParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  accent: 'blue' | 'teal' | 'lime';
  width: number;
}

/**
 * 60fps HTML5 Canvas wind-streamline field representing VAYU ("Intelligence in Motion").
 * Responds gently to cursor movement with layered Digital Blue (#547B9B),
 * calibrated VAYU Teal (#2F7E77), and surgical Electric Lime (#D9F36A) currents.
 */
export function WindCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = 0;
    let time = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const particles: StreamParticle[] = [];

    const createParticle = (randomizeX = true): StreamParticle => {
      const roll = Math.random();
      const accent: StreamParticle['accent'] =
        roll > 0.87 ? 'lime' : roll > 0.45 ? 'teal' : 'blue';
      return {
        x: randomizeX ? Math.random() * width : -40,
        y: Math.random() * height,
        vx: 0.7 + Math.random() * 0.9,
        vy: 0,
        life: Math.random() * 140,
        maxLife: 160 + Math.random() * 140,
        accent,
        width: accent === 'lime' ? 1.5 : 1.05,
      };
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(95, Math.max(42, Math.floor((width * height) / 14500)));
      particles.length = 0;
      for (let i = 0; i < targetCount; i++) {
        particles.push(createParticle(true));
      }

      if (prefersReducedMotion) {
        drawStaticField();
      }
    };

    const drawStaticField = () => {
      ctx.clearRect(0, 0, width, height);
      const ribbons = 9;
      for (let i = 0; i < ribbons; i++) {
        const baseY = (height / (ribbons + 1)) * (i + 1);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 24) {
          const wave =
            Math.sin(x * 0.0042 + i * 0.85) * 28 + Math.cos(x * 0.0021 - i * 0.5) * 16;
          if (x === 0) ctx.moveTo(x, baseY + wave);
          else ctx.lineTo(x, baseY + wave);
        }
        ctx.strokeStyle =
          i === 4
            ? 'rgba(217, 243, 106, 0.28)'
            : i % 2 === 0
              ? 'rgba(84, 123, 155, 0.16)'
              : 'rgba(47, 126, 119, 0.16)';
        ctx.lineWidth = i === 4 ? 1.3 : 1;
        ctx.stroke();
      }
    };

    const drawFrame = () => {
      time += 0.0065;
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural wind ribbons drifting across the canvas
      const ribbons = 7;
      for (let i = 0; i < ribbons; i++) {
        const baseY = height * (0.14 + (i / (ribbons - 1)) * 0.72);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 28) {
          let y =
            baseY +
            Math.sin(x * 0.0036 + time * 1.4 + i * 0.9) * 26 +
            Math.cos(x * 0.0019 - time * 0.9 + i * 0.6) * 14;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const radius = 230;
            if (distSq < radius * radius) {
              const force = (1 - Math.sqrt(distSq) / radius) * 26;
              y += dy >= 0 ? force : -force;
            }
          }

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          i === 3
            ? 'rgba(217, 243, 106, 0.20)'
            : i % 2 === 0
              ? 'rgba(84, 123, 155, 0.13)'
              : 'rgba(47, 126, 119, 0.14)';
        ctx.lineWidth = i === 3 ? 1.25 : 0.9;
        ctx.stroke();
      }

      // Kinetic streamline particles riding the wind vector field
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const prevX = p.x;
        const prevY = p.y;

        const fieldAngle =
          Math.sin(p.x * 0.0032 + time * 1.2) * 0.42 +
          Math.cos(p.y * 0.0045 - time * 0.8) * 0.34;

        p.vx += (Math.cos(fieldAngle) * 1.35 - p.vx) * 0.06;
        p.vy += (Math.sin(fieldAngle) * 0.95 - p.vy) * 0.06;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 210) {
            const push = (1 - dist / 210) * 0.55;
            p.vx += (dx / dist) * push + 0.22 * push;
            p.vy += (dy / dist) * push;
          }
        }

        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;

        const fadeIn = Math.min(1, p.life / 24);
        const fadeOut = Math.min(1, (p.maxLife - p.life) / 30);
        const alpha = Math.max(0, Math.min(fadeIn, fadeOut));

        const trailLen = 18;
        const tailX = prevX - p.vx * trailLen;
        const tailY = prevY - p.vy * trailLen;

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(p.x, p.y);
        if (p.accent === 'lime') {
          ctx.strokeStyle = `rgba(217, 243, 106, ${0.42 * alpha})`;
        } else if (p.accent === 'teal') {
          ctx.strokeStyle = `rgba(47, 126, 119, ${0.34 * alpha})`;
        } else {
          ctx.strokeStyle = `rgba(84, 123, 155, ${0.32 * alpha})`;
        }
        ctx.lineWidth = p.width;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (p.life >= p.maxLife || p.x > width + 60 || p.y < -60 || p.y > height + 60) {
          particles[i] = createParticle(false);
        }
      }

      animationFrameId = window.requestAnimationFrame(drawFrame);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    if (!prefersReducedMotion) {
      animationFrameId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
