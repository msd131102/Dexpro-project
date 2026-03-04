import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalculator, FaArrowRight } from 'react-icons/fa';

const GrowthCalculator = () => {
  const [visitors, setVisitors] = useState(0);
  const [conversion, setConversion] = useState(0);
  const [avgValue, setAvgValue] = useState(0);

  useEffect(() => {
    const animate = (setter, target, step, delay = 0) => {
      setTimeout(() => {
        let current = 0;
        const id = setInterval(() => {
          current += step;
          if (current >= target) {
            setter(target);
            clearInterval(id);
          } else {
            setter(current);
          }
        }, 25);
      }, delay);
    };

    animate(setVisitors, 500, 10, 200);
    animate(setConversion, 8, 1, 600);
    animate(setAvgValue, 20, 1, 1000);
  }, []);

  return (
    <section className="bg-white py-24 relative overflow-hidden" id="calculator">
      {/* Abstract Background Glows */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            The
            <span className="block text-emerald-500 mt-2 italic font-medium">Revenue Math That Matters</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Simple numbers. Clear outcomes. Predictable monthly growth when the system is engineered correctly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Left: Input Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <div className="bg-white border border-slate-200 p-8 md:p-10 rounded-[2.5rem] shadow-sm flex-grow">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                  <FaCalculator />
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight uppercase text-[13px] tracking-[0.2em] opacity-70">
                  Input Assumptions
                </h3>
              </div>

              <div className="space-y-6">
                {[
                  { label: "Monthly Visitors", value: visitors, suffix: "" },
                  { label: "Conversion Rate", value: conversion, suffix: "%" },
                  { label: "Average Deal Value", value: `₹${avgValue}K`, suffix: "" }
                ].map((item, i) => (
                  <div key={i} className="group relative">
                    <div className="flex justify-between items-center bg-slate-50 p-6 rounded-2xl border border-slate-200 transition-all duration-300 group-hover:border-emerald-500/20 group-hover:bg-white">
                      <span className="text-slate-600 font-medium">{item.label}</span>
                      <span className="text-2xl md:text-3xl font-black text-slate-900 font-mono">
                        {item.value}{item.suffix}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Results Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <div className="relative h-full overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 p-8 md:p-12 flex flex-col justify-center items-center text-center shadow-sm">
              {/* Glass Overlay Pattern */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none" />
              
              <div className="relative z-10">
                <div className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">
                  Projected Result
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
                  Monthly Revenue Generated
                </h3>
                
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: 1.2 }}
                  viewport={{ once: true }}
                  className="relative inline-block"
                >
                  <div className="text-7xl md:text-8xl font-black text-emerald-600 tracking-tighter drop-shadow-sm">
                    ₹8L
                  </div>
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-emerald-500/30 rounded-full blur-[1px]" />
                </motion.div>
                
                <div className="mt-10 inline-block px-6 py-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <p className="text-slate-700 font-mono text-sm tracking-wide">
                    500 × 8% × ₹20K = predictable outcome
                  </p>
                </div>

                <motion.div className="mt-12" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                   <a href="#apply" className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:gap-4 transition-all group">
                     Scale Your Revenue <FaArrowRight className="text-sm group-hover:animate-pulse" />
                   </a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GrowthCalculator;