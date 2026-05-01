"use client";
import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}

export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
}: TextGenerateEffectProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const controls = useAnimation();
  const wordsArray = words.split(" ");

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const renderWords = () => {
    return (
      <motion.div ref={ref} initial="hidden" animate={controls} variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.2 } },
      }}>
        {wordsArray.map((word, idx) => (
          <motion.span
            key={word + idx}
            className="opacity-0"
            variants={{
              hidden: { opacity: 0, filter: filter ? "blur(10px)" : "none" },
              visible: {
                opacity: 1,
                filter: filter ? "blur(0px)" : "none",
                transition: { duration, ease: "easeOut" },
              },
            }}
          >
            {word}{" "}
          </motion.span>
        ))}
      </motion.div>
    );
  };

  return (
    <div className={cn("font-bold", className)}>
      <div className="mt-4">
        <div className="text-2xl leading-snug tracking-wide text-white">
          {renderWords()}
        </div>
      </div>
    </div>
  );
};
