import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { services, siteConfig } from '../data';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto bg-neutral-100 dark:bg-neutral-900/30 md:rounded-3xl my-0 md:my-20 transition-colors duration-500">
      <SectionHeader 
        title={siteConfig.services.title} 
        subtitle={siteConfig.services.subtitle} 
        number={siteConfig.services.sectionNumber} 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {services.map((service, index) => (
            <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-white/5 p-8 rounded-2xl border border-neutral-200 dark:border-white/5 hover:border-blue-500/30 dark:hover:border-white/20 transition-colors group shadow-sm dark:shadow-none"
            >
                <div className="flex justify-between items-start mb-6">
                    <h3 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{service.title}</h3>
                    <span className="text-neutral-400 dark:text-gray-600 font-mono">0{service.id}</span>
                </div>
                <p className="text-neutral-600 dark:text-gray-400 mb-8 leading-relaxed text-sm md:text-base">
                    {service.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                    {service.tags.map(tag => (
                        <span key={tag} className="text-xs uppercase tracking-wider border border-neutral-200 dark:border-white/10 px-3 py-1 rounded-full text-neutral-500 dark:text-gray-500 bg-neutral-50 dark:bg-white/5">
                            {tag}
                        </span>
                    ))}
                </div>
            </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;