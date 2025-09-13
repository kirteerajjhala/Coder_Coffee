import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

// Lightweight cursor trail using springs for buttery motion
export default function CursorTrail() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const x = useSpring(-100, { stiffness: 300, damping: 35, mass: 0.4 });
  const y = useSpring(-100, { stiffness: 300, damping: 35, mass: 0.4 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    x.set(pos.x);
    y.set(pos.y);
  }, [pos.x, pos.y, x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-50 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
      style={{ x, y, background: "radial-gradient(circle, rgba(251,191,36,.45) 0%, rgba(251,191,36,.15) 50%, transparent 60%)" }}
    />
  );
}
