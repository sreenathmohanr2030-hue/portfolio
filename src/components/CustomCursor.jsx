import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target;
      const clickable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        window.getComputedStyle(target).cursor === "pointer";
      setIsPointer(Boolean(clickable));
    };

    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <motion.div
        animate={{
          x: pos.x - (isPointer ? 20 : 14),
          y: pos.y - (isPointer ? 20 : 14),
          width: isPointer ? 40 : 28,
          height: isPointer ? 40 : 28,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28, mass: 0.4 }}
        className="fixed top-0 left-0 z-[90] pointer-events-none rounded-full border border-purple-500/60 dark:border-cyan-400/60 bg-purple-500/10 backdrop-blur-[1px] hidden md:block"
      />
      <motion.div
        animate={{ x: pos.x - 3, y: pos.y - 3 }}
        transition={{ type: "spring", stiffness: 800, damping: 35 }}
        className="fixed top-0 left-0 z-[91] pointer-events-none w-1.5 h-1.5 rounded-full bg-purple-500 dark:bg-cyan-400 hidden md:block"
      />
    </>
  );
}
