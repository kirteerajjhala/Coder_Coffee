import { Children, ReactNode } from "react";
import { motion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
  once?: boolean;
  stagger?: number;
}

export default function Reveal({
  children,
  className,
  delay = 0,
  amount = 0.25,
  once = true,
  stagger = 0.08,
}: RevealProps) {
  const container = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: { delayChildren: delay, staggerChildren: stagger },
    },
  } as const;

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  } as const;

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
    >
      {Children.map(children, (child) => (
        <motion.div variants={item}>{child as any}</motion.div>
      ))}
    </motion.div>
  );
}
