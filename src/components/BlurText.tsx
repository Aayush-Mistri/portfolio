"use client";

import { motion, useReducedMotion } from "framer-motion";

interface BlurTextPart {
  text: string;
  accent?: boolean;
}

interface BlurTextProps {
  parts: BlurTextPart[];
  className?: string;
  delay?: number;
}

export default function BlurText({ parts, className = "", delay = 0 }: BlurTextProps) {
  const reduceMotion = useReducedMotion();
  const words = parts.flatMap((part) =>
    part.text
      .split(" ")
      .filter(Boolean)
      .map((word) => ({ word, accent: part.accent }))
  );

  return (
    <span className={className}>
      {words.map((item, index) => (
        <span key={`${item.word}-${index}`}>
          <motion.span
            style={{ display: "inline-block", willChange: "transform, filter, opacity" }}
            initial={reduceMotion ? false : { opacity: 0, y: 26, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.85,
              delay: delay + index * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {item.accent ? <em>{item.word}</em> : item.word}
          </motion.span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
