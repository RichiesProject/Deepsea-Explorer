import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
  color: string;
  pulse: number;
  pulseSpeed: number;
}

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = canvas.offsetWidth;
    let h = canvas.offsetHeight;
    canvas.width = w;
    canvas.height = h;

    // Colour palette: deep amber + electric cyan for depth contrast
    const colors = [
      'rgba(245,158,11,',   // amber
      'rgba(56,189,248,',   // sky-blue
      'rgba(251,191,36,',   // gold
      'rgba(14,165,233,',   // ocean-blue
      'rgba(255,255,255,',  // white (distant stars)
    ];

    // Generate particles
    const count = Math.floor((w * h) / 4000);
    const particles: Particle[] = Array.from({ length: Math.max(count, 120) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.4 + 0.05), // drift upward (bubbles)
      r: Math.random() * 1.8 + 0.4,
      opacity: Math.random() * 0.6 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.005,
    }));

    // Wave geometry for the ocean-surface shimmer effect
    let waveTime = 0;

    const drawWaves = () => {
      const waveCount = 4;
      for (let w2 = 0; w2 < waveCount; w2++) {
        const yBase = h * (0.55 + w2 * 0.12);
        const amp = 12 - w2 * 2;
        const freq = 0.006 + w2 * 0.002;
        const speed = waveTime * (0.6 + w2 * 0.15);
        const alpha = 0.04 - w2 * 0.007;

        ctx.beginPath();
        ctx.moveTo(0, yBase);
        for (let x = 0; x <= w; x += 4) {
          const y2 = yBase + Math.sin(x * freq + speed) * amp + Math.sin(x * freq * 2.3 - speed * 0.7) * (amp * 0.4);
          ctx.lineTo(x, y2);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = `rgba(56,189,248,${alpha})`;
        ctx.fill();
      }
    };

    // Draw scan lines for industrial texture
    const drawScanLines = () => {
      ctx.save();
      for (let y = 0; y < h; y += 4) {
        ctx.fillStyle = 'rgba(0,0,0,0.03)';
        ctx.fillRect(0, y, w, 1);
      }
      ctx.restore();
    };

    // Draw depth-light shaft
    const drawLightShaft = (t: number) => {
      const cx = w * 0.35 + Math.sin(t * 0.3) * w * 0.05;
      const grd = ctx.createRadialGradient(cx, -50, 0, cx, h * 0.7, w * 0.6);
      grd.addColorStop(0, 'rgba(56,189,248,0.07)');
      grd.addColorStop(0.5, 'rgba(14,165,233,0.03)');
      grd.addColorStop(1, 'rgba(4,13,26,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);
    };

    const draw = () => {
      animId = requestAnimationFrame(draw);
      waveTime += 0.012;

      // Background
      ctx.fillStyle = '#040d1a';
      ctx.fillRect(0, 0, w, h);

      // Depth gradient overlay
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, 'rgba(4,13,26,0)');
      bg.addColorStop(1, 'rgba(3,7,18,0.85)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      drawLightShaft(waveTime);
      drawWaves();

      // Particles
      for (const p of particles) {
        p.pulse += p.pulseSpeed;
        const pulseOpacity = p.opacity * (0.75 + 0.25 * Math.sin(p.pulse));

        // glow halo
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grd.addColorStop(0, `${p.color}${pulseOpacity})`);
        grd.addColorStop(1, `${p.color}0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.min(1, pulseOpacity * 1.4)})`;
        ctx.fill();

        // drift
        p.x += p.vx;
        p.y += p.vy;

        // wrap
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
      }

      drawScanLines();
    };

    draw();

    const onResize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w;
      canvas.height = h;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden"
    >
      {/* Animated canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      />

      {/* Bottom fade */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent 50%, #040d1a 100%)' }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(4,13,26,0.55) 100%)' }}
      />

      {/* Hero text content */}
      <div className="relative z-10 container mx-auto px-6 pt-24 pb-20">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[2px] w-14 bg-amber-400" />
              <span className="text-amber-400 font-mono tracking-[0.25em] uppercase text-xs font-bold">
                Deep-Sea Engineering
              </span>
              <div className="h-[2px] flex-1 max-w-[80px] bg-amber-400/30" />
            </div>

            {/* Headline */}
            <h1 className="text-[clamp(3rem,10vw,7rem)] font-extrabold tracking-tight text-white mb-6 leading-[1.02]">
              Frontier<br />
              <span
                style={{
                  background: 'linear-gradient(90deg, #f59e0b 0%, #fcd34d 40%, #38bdf8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Operations.
              </span>
            </h1>

            {/* Sub */}
            <p className="text-lg md:text-xl text-slate-300/90 mb-10 max-w-2xl font-light leading-relaxed">
              Precision, technology, and teamwork at thousands of metres below the surface.
              We are{' '}
              <span className="text-white font-semibold">RDdeepseaoffshore Engineering</span>.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                data-testid="link-hero-services"
                style={{ background: '#f59e0b', color: '#040d1a' }}
                className="inline-flex h-14 items-center justify-center px-10 text-sm font-bold hover:opacity-90 transition-opacity uppercase tracking-widest"
              >
                Our Services
              </a>
              <a
                href="#contact"
                data-testid="link-hero-contact"
                className="inline-flex h-14 items-center justify-center px-10 text-sm font-semibold border border-white/25 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all uppercase tracking-widest text-white"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <span className="text-white/35 text-[10px] tracking-[0.3em] uppercase font-mono">Scroll</span>
        <motion.div
          className="w-px h-10 origin-top"
          style={{ background: 'linear-gradient(to bottom, rgba(245,158,11,0.5), transparent)' }}
          animate={{ scaleY: [1, 0.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
