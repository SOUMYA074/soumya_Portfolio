import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { projects, personalDetails, siteConfig } from '../data';
import { ArrowUpRight } from 'lucide-react';

const Work: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="work" className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeader 
        title={siteConfig.work.title} 
        subtitle={siteConfig.work.subtitle} 
        number={siteConfig.work.sectionNumber} 
      />

      <div className="flex flex-col w-full">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative border-t border-neutral-200 dark:border-white/10 py-12 md:py-16 cursor-pointer transition-colors hover:bg-neutral-100 dark:hover:bg-white/5"
            onMouseEnter={() => setHoveredProject(project.id)}
            onMouseLeave={() => setHoveredProject(null)}
            onClick={() => window.open(personalDetails.social.github, '_blank')}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 z-10 relative">
              <div className="flex flex-col gap-2">
                  <h3 className="text-3xl md:text-5xl font-bold text-neutral-400 dark:text-gray-300 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors md:group-hover:translate-x-4 duration-300 flex items-center gap-3">
                    {project.title}
                    <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block" />
                  </h3>
                  <div className="flex md:hidden flex-wrap gap-2">
                      <span className="text-xs font-mono py-1 px-2 bg-neutral-200 dark:bg-white/10 rounded text-neutral-600 dark:text-gray-300">{project.category}</span>
                      <span className="text-xs font-mono py-1 px-2 bg-neutral-200 dark:bg-white/10 rounded text-neutral-600 dark:text-gray-300">{project.year}</span>
                  </div>
                  {project.description && (
                      <p className="md:hidden text-sm text-neutral-500 dark:text-gray-500 mt-2 leading-relaxed">{project.description}</p>
                  )}
              </div>
              <div className="hidden md:flex items-center gap-8 md:gap-16 text-neutral-500 dark:text-gray-500 group-hover:text-neutral-800 dark:group-hover:text-gray-300 transition-colors">
                <span className="text-lg uppercase tracking-wide">{project.category}</span>
                <span className="text-sm font-mono">{project.year}</span>
              </div>
            </div>

            {/* Floating Image Reveal on Desktop */}
            <motion.div
              className="hidden md:block absolute top-1/2 left-1/2 pointer-events-none z-20 overflow-hidden rounded-lg bg-neutral-900 shadow-2xl border border-white/10"
              initial={{ scale: 0, opacity: 0, x: "-50%", y: "-50%", rotate: -10 }}
              animate={{ 
                scale: hoveredProject === project.id ? 1 : 0, 
                opacity: hoveredProject === project.id ? 1 : 0,
                rotate: hoveredProject === project.id ? 0 : -10
              }}
              transition={{ duration: 0.4, ease: "circOut" }}
              style={{ width: '400px', height: '280px' }}
            >
               <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-90" /> 
               <div className="absolute inset-0 bg-black/10"></div>
               {project.description && (
                   <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-sm">
                       <p className="text-white text-xs leading-normal">{project.description}</p>
                   </div>
               )}
            </motion.div>
            
            {/* Mobile Image (Static) */}
            <div className="md:hidden mt-6 w-full h-48 rounded-lg overflow-hidden border border-neutral-200 dark:border-white/10">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-16 flex justify-center">
        <a href={personalDetails.social.github} target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-neutral-200 dark:border-white/20 rounded-full uppercase tracking-widest text-sm text-neutral-900 dark:text-white hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 flex items-center gap-2">
            {siteConfig.work.viewGithubBtn} <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default Work;