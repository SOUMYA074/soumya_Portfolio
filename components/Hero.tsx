import React, { useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { personalDetails, siteConfig } from '../data';
import { ArrowDown, Cpu, Code, Database, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const [imgError, setImgError] = useState(false);

  // 3D Tilt Effect State
  const x = useMotionValue(0);
  const yMove = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(yMove, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const xPct = (clientX - left) / width - 0.5;
    const yPct = (clientY - top) / height - 0.5;
    x.set(xPct * 20);
    yMove.set(yPct * 20);
  };

  const handleMouseLeave = () => {
    x.set(0);
    yMove.set(0);
  };

  const handleScrollDown = () => {
    const element = document.getElementById('about');
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center px-4 md:px-8 overflow-hidden pt-20">
      
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[700px] md:h-[700px] bg-blue-500/20 dark:bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      
      <div className="z-10 w-full max-w-7xl mx-auto flex flex-col items-center text-center gap-8 md:gap-10">
        
        {/* Status Pill */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-xs md:text-sm font-mono text-neutral-600 dark:text-gray-300 uppercase tracking-wider">
            {siteConfig.hero.statusText}
          </span>
        </motion.div>

        {/* 3D Scene Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1, type: "spring", bounce: 0.4 }}
          className="relative perspective-1000 group"
        >
            {/* Interactive Hover Card */}
            <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ 
                    rotateY: mouseX, 
                    rotateX: mouseY,
                    transformStyle: "preserve-3d"
                }}
                className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px] flex items-center justify-center"
            >
                {/* Glow behind avatar */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-full blur-3xl transform translate-z-[-40px]"></div>
                
                {/* Floating Elements (Parallax) */}
                <motion.div 
                    className="absolute -top-4 -left-4 md:top-0 md:left-0 bg-white dark:bg-neutral-800 p-3 rounded-2xl shadow-xl border border-neutral-200 dark:border-white/10 z-20"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transform: "translateZ(50px)" }}
                >
                    <Code className="w-6 h-6 text-blue-500" />
                </motion.div>

                <motion.div 
                    className="absolute -bottom-4 -right-4 md:bottom-10 md:right-4 bg-white dark:bg-neutral-800 p-3 rounded-2xl shadow-xl border border-neutral-200 dark:border-white/10 z-20"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    style={{ transform: "translateZ(60px)" }}
                >
                    <Cpu className="w-6 h-6 text-purple-500" />
                </motion.div>

                 <motion.div 
                    className="absolute top-1/2 -right-6 md:-right-12 bg-white dark:bg-neutral-800 p-2 rounded-full shadow-xl border border-neutral-200 dark:border-white/10 z-10"
                    animate={{ x: [0, 5, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    style={{ transform: "translateZ(30px)" }}
                >
                    <Database className="w-4 h-4 text-green-500" />
                </motion.div>

                 <motion.div 
                    className="absolute bottom-10 -left-6 md:-left-10 bg-white dark:bg-neutral-800 p-2 rounded-full shadow-xl border border-neutral-200 dark:border-white/10 z-10"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                    style={{ transform: "translateZ(40px)" }}
                >
                    <Zap className="w-4 h-4 text-yellow-500" />
                </motion.div>
                
                {/* The Avatar Image with Glow Effect */}
                <motion.img 
                    src={imgError ? "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Robot.png" : personalDetails.avatar}
                    onError={() => setImgError(true)}
                    alt="3D Avatar"
                    className="w-full h-full object-contain z-10 drop-shadow-[0_0_25px_rgba(59,130,246,0.5)] dark:drop-shadow-[0_0_35px_rgba(96,165,250,0.6)]"
                    animate={{ 
                        y: [0, -15, 0], // Floating animation
                        filter: [
                          "drop-shadow(0 0 25px rgba(59,130,246,0.5))",
                          "drop-shadow(0 0 40px rgba(59,130,246,0.7))",
                          "drop-shadow(0 0 25px rgba(59,130,246,0.5))"
                        ]
                    }}
                    transition={{
                        y: {
                          duration: 6,
                          ease: "easeInOut",
                          repeat: Infinity,
                        },
                        filter: {
                          duration: 3,
                          ease: "easeInOut",
                          repeat: Infinity,
                        }
                    }}
                    style={{ transform: "translateZ(20px)" }}
                />
            </motion.div>
        </motion.div>

        {/* Name & Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col items-center gap-2 z-20"
        >
           <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white text-center">
             {personalDetails.name}
           </h1>
           <h2 className="text-xl md:text-2xl text-blue-600 dark:text-blue-400 font-medium">
             {personalDetails.role}
           </h2>
        </motion.div>

        {/* Description */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="max-w-lg mx-auto z-20"
        >
          <p className="text-neutral-600 dark:text-gray-400 text-base md:text-lg leading-relaxed">
            {personalDetails.tagline}
          </p>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={handleScrollDown}
        style={{ opacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-400 dark:text-gray-600 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer z-30"
      >
        <span className="text-xs uppercase tracking-widest">{siteConfig.hero.scrollText}</span>
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </motion.button>

      <style>{`
        .perspective-1000 {
            perspective: 1000px;
        }
      `}</style>
    </section>
  );
};

export default Hero;