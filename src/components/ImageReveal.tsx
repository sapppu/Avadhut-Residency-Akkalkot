import { motion } from "motion/react";
import { ReactNode } from "react";

export function ImageReveal({ children, className = "" }: { children: ReactNode, className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ clipPath: "inset(0 0 0 0)" }}
        viewport={{ once: true, margin: "100px" }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
