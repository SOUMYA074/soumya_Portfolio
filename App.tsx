import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Services from './components/Services';
import Philosophy from './components/Philosophy';
import Contact from './components/Contact';
import AIChat from './components/AIChat';
import CustomCursor from './components/ui/CustomCursor';
import Marquee from './components/ui/Marquee';
import ScrollToTop from './components/ui/ScrollToTop';
import { motion, useScroll, useSpring } from 'framer-motion';
import { siteConfig } from './data';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Theme State - Default to Dark
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      // If saved theme exists, use it. Otherwise, default to TRUE (Dark).
      return savedTheme ? savedTheme === 'dark' : true;
    }
    return true;
  });

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Adding a noise texture overlay for that cinematic film grain look
  useEffect(() => {
    const noise = document.createElement('div');
    noise.style.position = 'fixed';
    noise.style.top = '0';
    noise.style.left = '0';
    noise.style.width = '100%';
    noise.style.height = '100%';
    noise.style.pointerEvents = 'none';
    noise.style.zIndex = '9990';
    noise.style.opacity = '0.05';
    noise.style.backgroundImage = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`;
    document.body.appendChild(noise);
    
    return () => {
      if(document.body.contains(noise)) {
        document.body.removeChild(noise);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-[#0a0a0a] text-neutral-900 dark:text-white selection:bg-blue-500 selection:text-white transition-colors duration-300">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Custom Cursor only visible on desktop */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      <Header isDark={isDark} toggleTheme={toggleTheme} />
      
      <main className="overflow-hidden">
        <Hero />
        
        <Marquee text={siteConfig.marquee.top} direction="left" speed={30} />
        
        <About />
        <Philosophy /> {/* Strengths Section */}
        <Work />
        
        <Marquee text={siteConfig.marquee.bottom} direction="right" speed={40} />
        
        <Services />
      </main>

      <Contact />
      <AIChat />
      <ScrollToTop />
    </div>
  );
};

export default App;