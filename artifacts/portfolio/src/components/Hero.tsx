import { useRef, useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
const navyaImg = "/images/navya.png";

// ── Floating particle canvas behind the portrait ──────────────────────────────
function AmbientCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);
    const onResize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);

    const dots = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.5 + Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      hue: Math.random() < 0.5 ? 195 : 270,
      alpha: 0.2 + Math.random() * 0.5,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0) d.x = W;
        if (d.x > W) d.x = 0;
        if (d.y < 0) d.y = H;
        if (d.y > H) d.y = 0;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${d.hue},90%,70%,${d.alpha})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" />;
}

// ── Mouse-tilt portrait ───────────────────────────────────────────────────────
function Portrait({ scrollProgress }: { scrollProgress: ReturnType<typeof useSpring> }) {
  const tiltRef = useRef({ rx: 0, ry: 0 });
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener("mousemove", onMove);
    const loop = () => {
      tiltRef.current.rx += (mouseRef.current.y * -10 - tiltRef.current.rx) * 0.05;
      tiltRef.current.ry += (mouseRef.current.x * 10 - tiltRef.current.ry) * 0.05;
      setTilt({ rx: tiltRef.current.rx, ry: tiltRef.current.ry });
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const portraitY = useTransform(scrollProgress, [0, 1], ["0px", "-100px"]);
  const portraitOpacity = useTransform(scrollProgress, [0, 0.55], [1, 0]);
  const portraitScale = useTransform(scrollProgress, [0, 0.65], [1, 0.85]);

  return (
    <motion.div
      className="relative flex items-end justify-center"
      style={{ y: portraitY, opacity: portraitOpacity, scale: portraitScale, perspective: "1000px" }}
    >
      {/* Glow orb behind image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 60%, rgba(0,212,255,0.18) 0%, rgba(124,58,237,0.14) 45%, transparent 75%)",
          filter: "blur(30px)",
        }}
      />

      {/* Floating + tilt wrapper */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.05s linear",
        }}
      >
        {/* Edge-lighting wrapper */}
        <div className="relative" style={{ filter: "drop-shadow(0 0 32px rgba(0,212,255,0.35)) drop-shadow(0 0 64px rgba(124,58,237,0.2))" }}>
          {/* Portrait image */}
          <motion.img
            src={navyaImg}
            alt="Navya Myadarapu"
            data-testid="img-navya-portrait"
            className="block object-cover object-top select-none"
            style={{
              width: "clamp(260px, 38vw, 520px)",
              height: "clamp(340px, 52vw, 680px)",
              borderRadius: "28px",
              opacity: 0.9,
              maskImage:
                "linear-gradient(to bottom, black 60%, rgba(0,0,0,0.5) 85%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 60%, rgba(0,0,0,0.5) 85%, transparent 100%)",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Blue edge-light left */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              borderRadius: "28px",
              background:
                "linear-gradient(to right, rgba(0,212,255,0.18) 0%, transparent 30%, transparent 70%, rgba(168,85,247,0.18) 100%)",
            }}
          />
        </div>

        {/* Ground shadow / reflection */}
        <div
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: "70%",
            height: "40px",
            background: "radial-gradient(ellipse, rgba(0,212,255,0.25) 0%, transparent 75%)",
            filter: "blur(16px)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

// ── Typewriter roles ──────────────────────────────────────────────────────────
const ROLES = [
  "AI Engineer",
  "Machine Learning Enthusiast",
  "Frontend Developer",
  "Hackathon Builder",
  "Creative Problem Solver",
];

// ── Hero ──────────────────────────────────────────────────────────────────────
export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 70, damping: 18 });

  // Background text parallax — moves up slower than scroll
  const bgTextY = useTransform(smoothProgress, [0, 1], ["0%", "18%"]);
  const bgTextOpacity = useTransform(smoothProgress, [0, 0.45, 0.75], [1, 0.6, 0]);

  // UI elements fade out slightly
  const uiOpacity = useTransform(smoothProgress, [0, 0.4], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((p) => (p + 1) % ROLES.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AmbientCanvas />
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── BACKGROUND TYPOGRAPHY ── z-1, behind portrait */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-[1]"
        style={{ y: bgTextY, opacity: bgTextOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.1 }}
      >
        <span
          className="font-display font-black uppercase leading-none tracking-tighter text-center block"
          style={{
            fontSize: "clamp(80px, 18vw, 260px)",
            background: "linear-gradient(135deg, rgba(60,60,80,0.6) 0%, rgba(0,150,255,0.25) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "blur(1px)",
            textShadow: "none",
            letterSpacing: "-0.03em",
          }}
        >
          NAVYA
        </span>
        <span
          className="font-display font-black uppercase leading-none tracking-tighter text-center block"
          style={{
            fontSize: "clamp(50px, 11vw, 160px)",
            background: "linear-gradient(135deg, rgba(40,40,60,0.5) 0%, rgba(100,60,200,0.2) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "blur(0.5px)",
            letterSpacing: "-0.03em",
          }}
        >
          MYADARAPU
        </span>
      </motion.div>

      {/* ── MAIN CONTENT LAYOUT — intro left, portrait right ── */}
      <div className="relative z-[10] w-full max-w-7xl mx-auto px-6 pt-20 pb-12 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
        {/* ── FOREGROUND UI — name, role, buttons (LEFT SIDE) ── z-20 */}
        <motion.div
          className="relative z-[20] flex-1 flex flex-col items-start text-left pointer-events-none order-2 lg:order-1"
          style={{ opacity: uiOpacity }}
        >
        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs tracking-[0.45em] text-cyan-400 uppercase font-mono mb-3">
            &lt; AI Engineer &amp; Builder /&gt;
          </p>
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold font-display tracking-tight text-white mb-1"
            style={{ textShadow: "0 0 30px rgba(0,212,255,0.2)" }}
          >
            Navya Myadarapu
          </h1>
        </motion.div>

        {/* Typewriter role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="h-8 overflow-hidden mb-8"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="text-base md:text-xl font-light tracking-widest uppercase text-cyan-300"
            >
              {ROLES[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap justify-start gap-3 pointer-events-auto"
        >
          <a
            href="#about"
            data-testid="button-explore"
            className="px-7 py-3 rounded-full font-bold flex items-center gap-2 transition-all duration-300 text-black text-sm"
            style={{
              background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
              boxShadow: "0 0 28px rgba(0,212,255,0.35), 0 0 56px rgba(124,58,237,0.15)",
            }}
          >
            Explore My Journey <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/resume.pdf"
            data-testid="button-resume"
            className="px-7 py-3 rounded-full font-bold flex items-center gap-2 text-white border border-white/20 hover:border-cyan-400/50 transition-all duration-300 text-sm"
            style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)" }}
          >
            Download Resume <Download className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            data-testid="button-contact"
            className="px-7 py-3 rounded-full font-bold flex items-center gap-2 text-white border border-white/20 hover:border-purple-400/50 transition-all duration-300 text-sm"
            style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)" }}
          >
            Contact Me <Mail className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.0 }}
          className="mt-6 flex gap-5 pointer-events-auto"
        >
          {[
            { href: "https://github.com/navyamyadarapu", icon: Github, label: "GitHub" },
            { href: "https://linkedin.com/in/navya-myadarapu", icon: Linkedin, label: "LinkedIn" },
            { href: "mailto:navya.myadarapu@example.com", icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              data-testid={`link-${label.toLowerCase()}`}
              title={label}
              className="p-2.5 rounded-full text-white/50 hover:text-cyan-400 border border-white/10 hover:border-cyan-400/40 transition-all duration-300"
              style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(8px)" }}
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </motion.div>
      </motion.div>

        {/* ── PORTRAIT (RIGHT SIDE) ── z-10 */}
        <div className="relative z-[10] flex-1 flex justify-center items-end order-1 lg:order-2">
          <Portrait scrollProgress={smoothProgress} />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none z-20"
        style={{ opacity: uiOpacity }}
      >
        <p className="text-[10px] tracking-widest text-white/25 uppercase font-mono">scroll</p>
        <div className="w-px h-10 bg-gradient-to-b from-cyan-400/50 to-transparent" />
      </motion.div>
    </section>
  );
}
