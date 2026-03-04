import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const BusinessFit = () => {
  const perfectFit = [
    "Generating ₹20L–₹5Cr annually",
    "Serious about systematic growth",
    "Ready to invest in infrastructure",
    "Open to data-driven execution",
    "Committed to long-term scale"
  ];

  const notSuitable = [
    "Startups with no stable revenue",
    "Limited growth budget",
    "Looking for one-time hacks",
    "Expecting overnight outcomes",
    "Not ready to follow process"
  ];

  return (
    <section className="bg-white py-16 md:py-24 px-5 md:px-8 overflow-hidden" id="who-we-work-with">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-semibold text-slate-900 mb-4 md:mb-6 tracking-tight">
            Is This the Right
            <span className="text-emerald-500 block mt-1 font-medium italic">Fit for Your Business?</span>
          </h2>
          <p className="text-sm md:text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            We're selective about our partnerships. Our systems are precision-engineered for specific growth stages.
          </p>
        </motion.div>

        {/* Responsive Grid: Single Column on Mobile, 2 on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 max-w-6xl mx-auto">
          
          {/* Perfect Fit Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white border border-emerald-200 rounded-[2rem] p-6 md:p-10 flex flex-col justify-between shadow-sm"
          >
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20 text-emerald-400">
                  <FaCheckCircle size={20} />
                </div>
                <h3 className="text-xs md:text-sm font-bold text-slate-900 uppercase tracking-[0.2em]">Perfect Fit</h3>
              </div>
              
              <div className="space-y-5 mb-10">
                {perfectFit.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="h-1 w-1 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                    <span className="text-slate-700 text-[15px] md:text-lg font-light leading-tight">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-emerald-50 p-4 md:p-6 rounded-2xl border border-emerald-200">
              <p className="text-emerald-700 text-xs md:text-sm italic leading-relaxed font-light">
                For owners who value systems over shortcuts and are ready for long-term scalability.
              </p>
            </div>
          </motion.div>

          {/* Not Suitable Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white border border-slate-200 rounded-[2rem] p-6 md:p-10 flex flex-col justify-between shadow-sm"
          >
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-slate-100 p-2 rounded-lg border border-slate-200 text-slate-500">
                  <FaTimesCircle size={20} />
                </div>
                <h3 className="text-xs md:text-sm font-bold text-slate-600 uppercase tracking-[0.2em]">Not Suitable</h3>
              </div>
              
              <div className="space-y-5 mb-10">
                {notSuitable.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="h-1 w-1 shrink-0 rounded-full bg-slate-600" />
                    <span className="text-slate-600 text-[15px] md:text-lg font-light leading-tight">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 p-4 md:p-6 rounded-2xl border border-slate-200">
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-light">
                If you're looking for overnight hacks or don't have stable revenue yet, we recommend alternative solutions.
              </p>
            </div>
          </motion.div>
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 text-center"
        >
          <div className="bg-white p-8 md:p-16 rounded-[2.5rem] max-w-4xl mx-auto border border-slate-200 shadow-sm">
            <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4">
              Still Unsure?
            </h3>
            <p className="text-slate-600 mb-10 max-w-xl mx-auto font-light text-sm md:text-base leading-relaxed">
              We’ll provide a 100% honest audit of your goals and current systems. No sales pressure, just clarity.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              <div className="py-2 border-b sm:border-b-0 sm:border-x border-slate-200">
                <div className="text-2xl font-bold text-emerald-400">30 Min</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-1 font-bold">Audit Call</div>
              </div>
              <div className="py-2 border-b sm:border-b-0 sm:border-r border-slate-200">
                <div className="text-2xl font-bold text-emerald-400">100%</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-1 font-bold">Transparent</div>
              </div>
              <div className="py-2">
                <div className="text-2xl font-bold text-emerald-400">Free</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-1 font-bold">Assessment</div>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href="#apply"
              className="inline-flex items-center justify-center bg-emerald-500 text-white px-10 py-4 rounded-full font-bold text-xs md:text-sm uppercase tracking-widest shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-colors"
            >
              Schedule Your Assessment
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default BusinessFit;