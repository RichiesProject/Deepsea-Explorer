import { useRef, useMemo, useEffect, useState, Component, ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, useReducedMotion } from 'framer-motion';

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function DeepSeaParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const count = 2400;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 24;
      if (Math.random() > 0.5) {
        col[i * 3] = 0.96; col[i * 3 + 1] = 0.62; col[i * 3 + 2] = 0.04;
      } else {
        col[i * 3] = 0.13; col[i * 3 + 1] = 0.83; col[i * 3 + 2] = 0.93;
      }
    }
    return [pos, col];
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.035;
    meshRef.current.rotation.x = Math.sin(t * 0.018) * 0.06;
    const attr = meshRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += 0.006;
      if (arr[i * 3 + 1] > 12) arr[i * 3 + 1] = -12;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.07} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}

function OceanFloorGrid() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.z = (clock.getElapsedTime() * 0.45) % 2;
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2.15, 0, 0]} position={[0, -5.5, -3]}>
      <planeGeometry args={[60, 45, 32, 26]} />
      <meshBasicMaterial color="#0f3460" wireframe transparent opacity={0.22} />
    </mesh>
  );
}

function FloatingRig() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.18;
    groupRef.current.position.y = Math.sin(t * 0.55) * 0.35;
  });
  return (
    <group ref={groupRef} position={[4.5, 0.5, -4]}>
      <mesh>
        <octahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial color="#f59e0b" emissive="#92400e" emissiveIntensity={0.4} wireframe />
      </mesh>
      <mesh position={[0, 1.8, 0]}>
        <coneGeometry args={[0.4, 1.2, 4]} />
        <meshStandardMaterial color="#f59e0b" emissive="#92400e" emissiveIntensity={0.3} wireframe />
      </mesh>
    </group>
  );
}

function DepthRings() {
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ringRefs.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.x = t * 0.22 + i * 0.55;
      m.rotation.z = t * 0.12 + i * 0.32;
    });
  });
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={i}
          ref={(el) => { ringRefs.current[i] = el; }}
          position={[-3.5 + i * 1.4, Math.sin(i * 1.1) * 1.8, -5.5 + i * 0.9]}
        >
          <torusGeometry args={[0.65 + i * 0.08, 0.03, 8, 32]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#22d3ee" : "#f59e0b"}
            emissive={i % 2 === 0 ? "#0e7490" : "#92400e"}
            emissiveIntensity={0.6}
          />
        </mesh>
      ))}
    </>
  );
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[2, 8, 3]} intensity={1.8} color="#f59e0b" />
      <pointLight position={[-10, 2, 5]} intensity={1.0} color="#22d3ee" />
      <fog attach="fog" args={["#030d1a", 14, 38]} />
      <DeepSeaParticles />
      <OceanFloorGrid />
      <FloatingRig />
      <DepthRings />
    </>
  );
}

function FallbackCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId: number;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);
    const colors = [
      'rgba(245,158,11,', 'rgba(56,189,248,', 'rgba(251,191,36,', 'rgba(14,165,233,', 'rgba(255,255,255,',
    ];
    const count = 150;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * 2000, y: Math.random() * 1200,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.4 + 0.05),
      r: Math.random() * 1.8 + 0.4,
      opacity: Math.random() * 0.6 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.005,
    }));
    let waveTime = 0;
    const draw = () => {
      animId = requestAnimationFrame(draw);
      waveTime += 0.012;
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = '#040d1a';
      ctx.fillRect(0, 0, W, H);
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, 'rgba(4,13,26,0)');
      bg.addColorStop(1, 'rgba(3,7,18,0.85)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      for (const p of particles) {
        p.pulse += p.pulseSpeed;
        const o = p.opacity * (0.75 + 0.25 * Math.sin(p.pulse));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `${p.color}${o})`);
        g.addColorStop(1, `${p.color}0)`);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.min(1, o * 1.4)})`; ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
      }
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}

export function Hero() {
  const [webglOk, setWebglOk] = useState<boolean | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    try {
      const test = document.createElement('canvas');
      const gl = test.getContext('webgl') || test.getContext('experimental-webgl');
      setWebglOk(!!gl);
    } catch {
      setWebglOk(false);
    }
  }, []);

  const bg3D = webglOk === true ? (
    <WebGLErrorBoundary fallback={<FallbackCanvas />}>
      <Canvas
        camera={{ position: [0, 0, 9], fov: 58 }}
        gl={{ antialias: true, alpha: false }}
        style={{ background: '#030d1a' }}
      >
        <Scene3D />
      </Canvas>
    </WebGLErrorBoundary>
  ) : (
    <FallbackCanvas />
  );

  const slideY = prefersReducedMotion ? 0 : 28;
  const duration = prefersReducedMotion ? 0.01 : 0.75;
  const ease = [0.22, 1, 0.36, 1] as const;

  const itemVariants = (delay: number) => ({
    initial: { opacity: 0, y: slideY },
    animate: { opacity: 1, y: 0 },
    transition: { duration, delay: prefersReducedMotion ? 0 : delay, ease },
  });

  return (
    <section
      id="hero"
      className="relative h-[100dvh] w-full flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        {webglOk !== null && bg3D}
      </div>

      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(3,13,26,0.88) 0%, rgba(3,13,26,0.5) 55%, transparent 100%)' }}
      />
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent 55%, #040d1a 100%)' }}
      />

      <div className="relative z-10 container mx-auto px-6 pt-24 pb-20">
        <div className="max-w-5xl">

          <motion.div
            initial={{ opacity: 0, y: slideY }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, delay: prefersReducedMotion ? 0 : 0.1, ease }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[2px] w-14 bg-amber-400" />
              <span className="text-amber-400 font-mono tracking-[0.25em] uppercase text-xs font-bold">
                Deep-Sea Engineering
              </span>
              <div className="h-[2px] flex-1 max-w-[80px] bg-amber-400/30" />
            </div>
          </motion.div>

          <motion.h1
            className="font-extrabold tracking-tight text-white mb-6 leading-[1.12]"
            {...itemVariants(0.18)}
          >
            <span className="block text-[clamp(1.5rem,3.8vw,3.2rem)]">Pioneering the Deep —</span>
            <span
              className="block text-[clamp(1.6rem,4.2vw,3.6rem)]"
              style={{
                background: 'linear-gradient(90deg, #f59e0b 0%, #fcd34d 50%, #38bdf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Where Precision Engineering
            </span>
            <span className="block text-[clamp(1.6rem,4.2vw,3.6rem)]">Meets the World's Most</span>
            <span
              className="block text-[clamp(1.5rem,3.8vw,3.2rem)]"
              style={{
                background: 'linear-gradient(90deg, #38bdf8 0%, #f59e0b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Demanding Offshore Projects.
            </span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-slate-300/90 mb-10 max-w-2xl font-light leading-relaxed"
            {...itemVariants(0.26)}
          >
            From ultra-deepwater drilling campaigns to complex subsea infrastructure, <strong className="text-white font-semibold">RDdeepseaoffshore Engineering</strong> delivers
            full-lifecycle offshore solutions at depths and environments where only the best survive.
            Zero compromise. Every deployment.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            {...itemVariants(0.34)}
          >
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
          </motion.div>

        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: prefersReducedMotion ? 0 : 1.4, duration: prefersReducedMotion ? 0.01 : 0.8 }}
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
