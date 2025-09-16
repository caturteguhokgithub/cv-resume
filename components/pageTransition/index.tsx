import { motion, AnimatePresence, useReducedMotion, Variants } from "framer-motion";
import { useRouter } from "next/router";
import { ReactNode } from "react";

const variants: Variants = {
 in: {
  scale: 0.8,
  y: 100,
  x: "100%",
  transition: {
   duration: 0.4,
  },
 },
 center: {
  x: 0,
  scale: 0.8,
  transformOrigin: "top",
  transition: {
   duration: 0.4,
  },
 },
 scaleUp: {
  scale: 1,
  y: 0,
  transition: {
   duration: 0.4,
   delay: 0.5,
  },
 },
 scaleDown: {
  scale: 0.8,
  y: 100,
  transition: {
   duration: 0.4,
  },
 },
 out: {
  opacity: 0,
  x: "-100%",
  transition: {
   duration: 0.4,
   delay: 0.5,
  },
 },
};

/*
 * Read the blog post here:
 * https://letsbuildui.dev/articles/animated-page-transitions-in-nextjs
 */
interface TransitionEffect3Props {
  children: ReactNode;
}

const TransitionEffect3 = ({ children }: TransitionEffect3Props) => {
 const { asPath } = useRouter();
 const shouldReduceMotion = useReducedMotion();

 return (
  <AnimatePresence initial={false} mode="wait">
   <motion.div
    key={asPath}
    variants={!shouldReduceMotion ? variants : undefined}
    initial="in"
    animate={["center", "scaleUp"]}
    exit={["scaleDown", "out"]}
   >
    {children}
   </motion.div>
  </AnimatePresence>
 );
};

export default TransitionEffect3;
