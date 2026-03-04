import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const FounderMessage = () => {
  return (
    <section className="bg-white py-16 md:py-24 relative overflow-hidden" id="founder">
      {/* Soft background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/[0.04] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="text-2xl md:text-4xl font-semibold text-slate-900 mb-3 tracking-tight">
            Founder
            <span className="block text-emerald-500 font-normal mt-1 italic">Message</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative bg-white border border-slate-100 rounded-2xl md:rounded-[2rem] p-7 md:p-14 shadow-sm"
        >
          {/* Refined quote icon */}
          <div className="absolute -top-4 left-8 w-8 h-8 md:w-10 md:h-10 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/10">
            <FaQuoteLeft className="text-white text-xs md:text-sm" />
          </div>

          <div className="relative">
            {/* Reduced weight from bold to normal/light for elegant feel */}
            <blockquote className="text-base md:text-xl font-light text-slate-700 leading-relaxed mb-6 md:mb-8 italic">
              "Predictable revenue is never random. It is the result of a structured system — clear acquisition,
              conversion, tracking, and optimization working together every day."
            </blockquote>
            
            <p className="text-slate-500 text-sm md:text-lg leading-relaxed mb-8 md:mb-10 font-light">
              At Dexpro, we build this full stack for businesses that want dependable growth, not short-term spikes.
            </p>

            <div className="flex items-center gap-4 pt-6 md:pt-8 border-t border-slate-50">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-tr from-emerald-400 to-blue-400 p-[1.5px]">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-emerald-500 font-medium text-sm md:text-base">
                  RK
                </div>
              </div>
              
              <div>
                <h4 className="text-slate-900 font-medium text-base md:text-lg tracking-tight">Rajesh Kumar</h4>
                <p className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] mt-0.5">
                  Founder, Dexpro Growth Systems
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FounderMessage;