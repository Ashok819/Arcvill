import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { defaultViewport, fadeUp } from "@/utils/animations";
import type { Variants } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  className?: string;
}

export default function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className,
}: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
