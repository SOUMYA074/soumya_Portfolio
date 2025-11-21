import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { philosophy, siteConfig } from '../data';
import { Zap, Code, Brain, Layers } from 'lucide-react';

const icons = [Zap, Layers, Code, Brain];

const Philosophy: React.FC = () => {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeader 
        title={siteConfig.philosophy.title} 
        subtitle={siteConfig.philosophy.subtitle} 
        number={siteConfig.philosophy.sectionNumber} 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {philosophy.map((item, index) => {
          const Icon = icons[index % icons.length];
          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-8 md:p-12 rounded-3xl bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-white/10 hover:border-blue-500 dark:hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-2 shadow-sm hover:shadow-xl dark:shadow-none"
            >
              <div className="absolute top-8 right-8 text-neutral-100 dark:text-white/5 text-6xl md:text-8xl font-bold group-hover:text-blue-50 dark:group-hover:text-blue-900/20 transition-colors duration-500 pointer-events-none">
                0{index + 1}
              </div>

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="mb-6 md:mb-10 w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Icon className="w-7 h-7" />
                </div>
                
                <div>
                  <h3 className="text-2xl md:text-4xl font-bold mb-4 text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-lg text-neutral-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Philosophy;