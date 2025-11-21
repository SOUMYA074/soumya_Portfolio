import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  number: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, number }) => {
  return (
    <div className="flex flex-col gap-4 mb-16 md:mb-24">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="flex items-center gap-4"
      >
        <span className="text-sm font-mono text-gray-400">/{number}</span>
        <div className="h-[1px] w-12 bg-gray-700"></div>
        <span className="text-sm uppercase tracking-widest text-gray-400">{subtitle}</span>
      </motion.div>
      <motion.h2 
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true }}
        className="text-5xl md:text-7xl font-bold tracking-tight"
      >
        {title}
      </motion.h2>
    </div>
  );
};

export default SectionHeader;
