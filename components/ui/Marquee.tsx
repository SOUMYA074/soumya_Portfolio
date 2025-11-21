import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
  direction?: 'left' | 'right';
  speed?: number;
}

const Marquee: React.FC<MarqueeProps> = ({ text, direction = 'left', speed = 20 }) => {
  return (
    <div className="relative flex overflow-hidden py-8 bg-neutral-900 dark:bg-white text-white dark:text-black border-y border-neutral-800 dark:border-gray-200">
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{
            x: direction === 'left' ? ["0%", "-50%"] : ["-50%", "0%"],
          }}
          transition={{
            duration: speed,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-6xl md:text-8xl font-black uppercase tracking-tighter mx-8 opacity-90">
              {text} <span className="text-blue-500 dark:text-blue-600 mx-4">•</span>
            </span>
          ))}
        </motion.div>
      </div>
      {/* Gradient Fade edges */}
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-neutral-900 dark:from-white to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-neutral-900 dark:from-white to-transparent z-10 pointer-events-none"></div>
    </div>
  );
};

export default Marquee;