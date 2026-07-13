"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MouseGlow() {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const x = useSpring(mouseX, {
    stiffness: 120,
    damping: 20,
  });

  const y = useSpring(mouseY, {
    stiffness: 120,
    damping: 20,
  });

  const move = (e) => {
    mouseX.set(e.clientX - 200);
    mouseY.set(e.clientY - 200);
  };

  return (
    <div
      onMouseMove={move}
      className="absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={{
          x,
          y,
        }}
        className="absolute h-[400px] w-[400px] rounded-full bg-green-500/20 blur-[140px]"
      />
    </div>
  );
}