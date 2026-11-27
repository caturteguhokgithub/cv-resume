import { motion } from "framer-motion";

const AnimatedLogo = ({ size = 100 }: { size?: number }) => {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 384.83 384.84"
      fill="none"
      stroke="currentColor"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g id="g4">
        {/* Circle outer */}
        <motion.path
          d="M5.51,192.42 A186.91,186.91 0 0,0 379.33,192.42 A186.91,186.91 0 0,0 5.51,192.42 Z"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            delay: 0,
          }}
        />
        {/* O (line h before) */}
        <motion.path
          d="m11.794 159.82 103.38 0.16923"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            delay: 0.4,
          }}
        />
        {/* O (circle) */}
        <motion.path
          d="M115.171,160.621 A46.959,46.959 0 1,1 115.171,254.539 A46.959,46.959 0 1,1 115.171,160.621 Z"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            delay: 0.8,
          }}
        />
        {/* K (line h before) */}
        <motion.path
          d="m115.18 159.73 76.26 0.28491"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            delay: 1.2,
          }}
        />
        {/* K (head) */}
        <motion.path
          d="m183.124 112c0 53.1036 0.062 51.908 51.908 51.908 28.668 0 51.908-23.24 51.908-51.908 0-28.668-23.24-51.908-51.908-51.908-28.668 0-51.908 23.24-51.908 51.908z"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            delay: 1.6,
          }}
        />
        {/* K (line v after) */}
        <motion.path
          d="m187.68 169.26-0.12206 32.668"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            delay: 2.0,
          }}
        />
        {/* K (line h arrow) */}
        <motion.path
          d="m286.808 212.33274-99.768-0.37274"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            // delay: 2.4,
            delay: 3.2,
          }}
        />
        {/* K (line v arrow) */}
        <motion.path
          d="m187.37726 311.398 0.37274-99.768"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            // delay: 2.8,
            delay: 3.2,
          }}
        />
        {/* K (line diagonal arrow) */}
        <motion.path
          d="m287.38 311.237-100.01-99.267"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            // delay: 3.2,
            delay: 2.8,
          }}
        />
        {/* K (end arrow) */}
        <motion.path
          d="m333.251 312.2483c-16.601 10.5507-45.861-1.0583-45.861-1.0583"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            // delay: 3.6,
            delay: 2.4,
          }}
        />
      </g>
    </motion.svg>
  );
};

export default AnimatedLogo;
