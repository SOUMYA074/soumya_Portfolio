import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { experience } from '../data';

const Experience: React.FC = () => {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
       <SectionHeader title="Journey" subtitle="Experience" number="04" />
       
       <div className="relative mt-12">
         {/* Vertical Line */}
         <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-neutral-200 dark:bg-white/10 transform md:-translate-x-1/2"></div>

         <div className="flex flex-col gap-16 md:gap-32">
            {experience.map((exp, index) => (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-start md:items-center w-full`}
                >
                    {/* Timeline Dot */}
                    <div className="absolute left-[-5px] md:left-1/2 top-0 md:top-1/2 w-2.5 h-2.5 bg-blue-600 dark:bg-blue-500 rounded-full transform md:-translate-x-1/2 md:-translate-y-1/2 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                    
                    <div className="flex-1 w-full md:w-1/2 pl-8 md:pl-0 md:pr-16 md:text-right">
                         {index % 2 !== 0 && (
                            <div className="hidden md:block">
                                <span className="text-blue-600 dark:text-blue-400 font-mono text-sm mb-2 block">{exp.year}</span>
                                <h3 className="text-3xl font-bold mb-2 text-neutral-900 dark:text-white">{exp.title}</h3>
                                <h4 className="text-lg text-neutral-600 dark:text-gray-400 mb-4">{exp.role}</h4>
                                <p className="text-neutral-500 dark:text-gray-500 leading-relaxed">{exp.description}</p>
                            </div>
                         )}
                         {/* Mobile View */}
                         <div className="md:hidden">
                            <span className="text-blue-600 dark:text-blue-400 font-mono text-sm mb-2 block">{exp.year}</span>
                            <h3 className="text-2xl font-bold mb-1 text-neutral-900 dark:text-white">{exp.title}</h3>
                            <h4 className="text-base text-neutral-600 dark:text-gray-400 mb-2">{exp.role}</h4>
                            <p className="text-neutral-500 dark:text-gray-500 text-sm leading-relaxed">{exp.description}</p>
                         </div>
                    </div>

                    <div className="flex-1 w-full md:w-1/2 pl-8 md:pl-16">
                        {index % 2 === 0 && (
                             <div className="hidden md:block">
                                <span className="text-blue-600 dark:text-blue-400 font-mono text-sm mb-2 block">{exp.year}</span>
                                <h3 className="text-3xl font-bold mb-2 text-neutral-900 dark:text-white">{exp.title}</h3>
                                <h4 className="text-lg text-neutral-600 dark:text-gray-400 mb-4">{exp.role}</h4>
                                <p className="text-neutral-500 dark:text-gray-500 leading-relaxed">{exp.description}</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            ))}
         </div>
       </div>
    </section>
  );
};

export default Experience;