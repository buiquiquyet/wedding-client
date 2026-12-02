import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const hearts = [
  { left: "5%", delay: 0, duration: 9, size: 12 },
  { left: "14%", delay: 2.5, duration: 10, size: 15 },
  { left: "23%", delay: 5, duration: 8.5, size: 10 },
  { left: "32%", delay: 1.2, duration: 11, size: 13 },
  { left: "41%", delay: 6, duration: 9.5, size: 11 },
  { left: "50%", delay: 3.5, duration: 10, size: 14 },
  { left: "59%", delay: 7, duration: 8.5, size: 10 },
  { left: "68%", delay: 0.8, duration: 11, size: 13 },
  { left: "76%", delay: 4.5, duration: 9, size: 15 },
  { left: "84%", delay: 2, duration: 10.5, size: 11 },
  { left: "92%", delay: 6.5, duration: 9, size: 13 },
  { left: "97%", delay: 3, duration: 11, size: 10 },
];

export default function FallingHearts() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
  }, []);

  if (reduceMotion || !active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 2147483647 }}
    >
      {hearts.map((heart, index) => (
        <motion.span
          key={index}
          className="absolute top-[-25px] select-none"
          style={{
            left: heart.left,
            fontSize: heart.size,
            color: index % 2 === 0 ? "#D8C69D" : "#F2E4DC",
            textShadow: "0 1px 6px rgba(0,0,0,0.12)",
            willChange: "transform, opacity",
          }}
          initial={{
            y: "-5vh",
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            y: "110vh",
            opacity: [0, 0.8, 0.8, 0],
            rotate: [0, 25, -20, 15],
            x: [0, 12, -10, 8],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "linear",
          }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}
