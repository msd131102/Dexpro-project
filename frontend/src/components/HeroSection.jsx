import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

const HeroSection = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section className="relative overflow-hidden bg-[#0a0f1a] pt-28 pb-16 md:pt-40 md:pb-24 min-h-screen flex items-center" id="hero">
      
      {/* Refined Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-[10%] right-[0%] w-[30%] h-[30%] bg-blue-600/5 blur-[100px] rounded-full" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full"
      >
        <div className="max-w-4xl mx-auto lg:mx-0">
          
          {/* Refined Badge */}
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-xs md:text-sm font-medium mb-6 backdrop-blur-sm tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-40"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              REVENUE SYSTEMS FOR SCALE
            </span>
          </motion.div>

          {/* Balanced Headline - Adjusted weight and size */}
          <motion.h1 
            variants={fadeUp}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.15] tracking-tight mb-8"
          >
            Predictable Revenue Systems
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200 opacity-90">
              for Growing Businesses
            </span>
          </motion.h1>

          {/* Elegant Description */}
          <motion.p 
            variants={fadeUp}
            className="text-base md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed font-light"
          >
            Stop leaving revenue to chance. We design and implement practical systems that create consistent growth month after month.
          </motion.p>

          {/* Optimized Buttons */}
          <motion.div 
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <a
              href="#apply"
              className="group flex items-center justify-center gap-2 bg-emerald-500 text-[#0a0f1a] px-7 py-4 rounded-xl font-bold text-base transition-all hover:bg-emerald-400 shadow-lg shadow-emerald-500/10 active:scale-95"
            >
              Apply for Growth Strategy Call 
              <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#how-it-works"
              className="flex items-center justify-center px-7 py-4 rounded-xl font-semibold text-base text-white border border-white/10 hover:bg-white/5 transition-all"
            >
              See How It Works
            </a>
          </motion.div>

          {/* Sophisticated Stats Section */}
          <motion.div 
            variants={fadeUp}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/5 pt-10"
          >
            {[
              { value: '90%', label: 'Client Retention' },
              { value: '₹12Cr+', label: 'Revenue Generated' },
              { value: '45+', label: 'Systems Built' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col">
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {item.value}
                </div>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-500 font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </motion.div>

      {/* Subtle Background Pattern */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-[0.03] pointer-events-none hidden lg:block">
        <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 100h1000M0 200h1000M0 300h1000M0 400h1000M0 500h1000M0 600h1000M0 700h1000M0 800h1000M0 900h1000" stroke="#fff" strokeWidth="1"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;