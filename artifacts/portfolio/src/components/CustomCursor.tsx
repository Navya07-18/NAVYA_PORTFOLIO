import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useSpring, AnimatePresence } from "framer-motion";

type CursorState = "default" | "button" | "link" | "card";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

function isTouchDevice() {
  return (
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0)
  );
}

export function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const rippleCounter = useRef(0);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rawX = useRef(0);
  const rawY = useRef(0);

  // Smooth spring-following position
  const springConfig = { stiffness: 180, damping: 22, mass: 0.8 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  const addRipple = useCallback((x: number, y: number) => {
    const id = rippleCounter.current++;
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 700);
  }, []);

  useEffect(() => {
    if (isTouchDevice()) return;
    setMounted(true);

    const onMouseMove = (e: MouseEvent) => {
      rawX.current = e.clientX;
      rawY.current = e.clientY;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isButton =
        target.tagName === "BUTTON" ||
        !!target.closest("button") ||
        target.getAttribute("role") === "button";
      const isCard = !!target.closest("[data-cursor='card']");
      const isLink =
        target.tagName === "A" || !!target.closest("a");

      if (isButton) setCursorState("button");
      else if (isCard) setCursorState("card");
      else if (isLink) setCursorState("link");
      else setCursorState("default");
    };

    const onClick = (e: MouseEvent) => {
      addRipple(e.clientX, e.clientY);
    };

    const onScroll = () => {
      setIsScrolling(true);
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
      scrollTimer.current = setTimeout(() => setIsScrolling(false), 200);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    // Hide default cursor globally
    document.documentElement.style.cursor = "none";

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.documentElement.style.cursor = "";
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  }, [cursorX, cursorY, addRipple, isVisible]);

  if (!mounted || isTouchDevice()) return null;

  // Sizing
  const size = isScrolling ? 48 : cursorState === "button" ? 64 : 56;

  return (
    <>
      {/* Main avatar cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: cursorX, y: cursorY }}
      >
        <motion.div
          animate={{
            width: size,
            height: size,
            x: -size / 2,
            y: -size / 2,
            rotate: cursorState === "button" ? 12 : 0,
            scale: isScrolling ? 0.82 : 1,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="relative"
        >
          {/* Panda emoji cursor */}
          <motion.span
            className="text-4xl"
            animate={{
              scale: cursorState === "button" ? 1.2 : 1,
              rotate: cursorState === "button" ? 15 : 0,
            }}
            transition={{ duration: 0.2 }}
          >
            🐼
          </motion.span>

          {/* Floating bob animation overlay (subtle y movement) */}
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Link ring */}
        <AnimatePresence>
          {cursorState === "link" && (
            <motion.div
              key="link-ring"
              className="absolute pointer-events-none"
              style={{ top: -size / 2 - 8, left: -size / 2 - 8 }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1, rotate: 360 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{
                opacity: { duration: 0.2 },
                scale: { type: "spring", stiffness: 300, damping: 18 },
                rotate: { duration: 2, repeat: Infinity, ease: "linear" },
              }}
            >
              <svg
                width={size + 16}
                height={size + 16}
                viewBox={`0 0 ${size + 16} ${size + 16}`}
              >
                <circle
                  cx={(size + 16) / 2}
                  cy={(size + 16) / 2}
                  r={(size + 16) / 2 - 2}
                  fill="none"
                  stroke="rgba(168,85,247,0.7)"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Click ripples — rendered at raw mouse position, no spring lag */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.div
            key={r.id}
            className="fixed pointer-events-none z-[9998] rounded-full border border-cyan-400/60"
            style={{
              left: r.x,
              top: r.y,
              x: "-50%",
              y: "-50%",
            }}
            initial={{ width: 0, height: 0, opacity: 0.9 }}
            animate={{ width: 80, height: 80, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </>
  );
}
