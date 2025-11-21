import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { personalDetails, skills, siteConfig } from '../data';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-200 dark:border-white/5">
      <SectionHeader 
        title={siteConfig.about.title} 
        subtitle={siteConfig.about.subtitle} 
        number={siteConfig.about.sectionNumber} 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-7">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-4xl font-light leading-tight text-neutral-800 dark:text-gray-200 mb-8"
          >
            I am <span className="text-blue-600 dark:text-blue-400 font-normal">{personalDetails.name}</span>, a passionate {personalDetails.role} from {personalDetails.location}.
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-neutral-600 dark:text-gray-400 leading-relaxed max-w-2xl"
          >
            {personalDetails.bio}
          </motion.p>
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="mt-8"
          >
             <h4 className="text-neutral-900 dark:text-white font-bold mb-2">Leadership</h4>
             <p className="text-neutral-600 dark:text-gray-400">{personalDetails.leadership}</p>
          </motion.div>
        </div>

        <div className="md:col-span-5">
            <h3 className="text-xl font-bold mb-6 border-b border-neutral-200 dark:border-white/10 pb-4 text-neutral-900 dark:text-white">
              {siteConfig.about.skillsTitle}
            </h3>
            <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                    <motion.span 
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-4 py-2 border border-neutral-200 dark:border-white/10 rounded-full text-sm text-neutral-600 dark:text-gray-300 hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-default"
                    >
                        {skill}
                    </motion.span>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;