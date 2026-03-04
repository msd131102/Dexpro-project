import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChartLine } from 'react-icons/fa';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
  }, [isMenuOpen]);

  return (
    <>
      {/* Mobile Toggle Button - Completely Independent for Visibility */}
      <div className="md:hidden fixed top-5 right-5 z-[200]">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-emerald-500/10 backdrop-blur-md border border-white/10 text-white shadow-lg shadow-black/20"
        >
          {isMenuOpen ? <HiX size={28} className="text-emerald-400" /> : <HiMenuAlt3 size={28} />}
        </button>
      </div>

      <nav 
        className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
          scrolled 
            ? 'py-4 bg-[#0a0f1a]/90 backdrop-blur-xl border-b border-white/5' 
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo Section */}
            <div className="flex items-center">
              <a href="#hero" className="group flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center transition-all group-hover:bg-emerald-500 group-hover:text-[#0a0f1a]">
                  <FaChartLine className="text-base" />
                </div>
                <span className="text-lg font-bold text-white tracking-tight">
                  Dexpro <span className="font-light text-slate-400">Growth Systems</span>
                </span>
              </a>
            </div>
            
            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-10">
              {['Framework', 'Capabilities', 'Process'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="text-slate-400 hover:text-white text-[13px] font-medium tracking-[0.1em] uppercase transition-all group"
                >
                  {item}
                  <span className="block h-[1px] w-0 bg-emerald-400 transition-all group-hover:w-full" />
                </a>
              ))}
              <motion.a 
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="#apply" 
                className="bg-emerald-500 text-[#0a0f1a] px-7 py-2.5 rounded-full font-bold text-[13px] uppercase tracking-wider"
              >
                Apply Now
              </motion.a>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-full h-screen bg-[#0a0f1a] z-[150] md:hidden flex items-center justify-center"
          >
            {/* Glow effect inside menu */}
            <div className="absolute top-[-20%] right-[-20%] w-[80%] h-[80%] bg-emerald-500/10 blur-[120px] rounded-full" />
            
            <div className="flex flex-col items-center gap-10 relative z-10 text-center">
              {['Framework', 'Capabilities', 'Process'].map((item, idx) => (
                <motion.a 
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-4xl font-light text-white tracking-tight hover:text-emerald-400"
                >
                  {item}
                </motion.a>
              ))}
              <motion.a 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                href="#apply" 
                onClick={() => setIsMenuOpen(false)}
                className="mt-6 bg-emerald-500 text-[#0a0f1a] px-12 py-5 rounded-full font-black text-xl shadow-xl shadow-emerald-500/20"
              >
                Apply Now
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;