import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaExchangeAlt, FaCogs, FaRocket } from 'react-icons/fa';

const RevenueFramework = () => {
  const framework = [
    {
      number: "01",
      title: "Attract",
      icon: <FaUsers />,
      points: ["Define ideal audience", "Build acquisition channels", "Capture qualified leads"],
      color: "from-blue-500 to-blue-600",
      glow: "shadow-blue-500/10"
    },
    {
      number: "02",
      title: "Convert",
      icon: <FaExchangeAlt />,
      points: ["Improve offer clarity", "Optimize funnel steps", "Increase close rates"],
      color: "from-emerald-500 to-teal-600",
      glow: "shadow-emerald-500/10"
    },
    {
      number: "03",
      title: "Optimize",
      icon: <FaCogs />,
      points: ["Track key metrics", "Run controlled tests", "Eliminate conversion leaks"],
      color: "from-indigo-500 to-violet-600",
      glow: "shadow-indigo-500/10"
    },
    {
      number: "04",
      title: "Scale",
      icon: <FaRocket />,
      points: ["Automate repeatable tasks", "Expand winning channels", "Scale predictable growth"],
      color: "from-rose-500 to-pink-600",
      glow: "shadow-rose-500/10"
    }
  ];

  return (
    <section className="bg-[#0a0f1a] py-16 md:py-24 relative overflow-hidden" id="framework">
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-semibold md:font-bold text-white mb-4 md:mb-6 tracking-tight">
            The
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500 mt-1 md:mt-2">
              4-Step Revenue Framework
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            A systematic approach to building revenue that scales. No guesswork, no hacks—just proven systems that deliver predictable results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {framework.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="h-full bg-slate-900/30 backdrop-blur-md border border-white/5 rounded-3xl p-6 md:p-8 transition-all duration-500 group-hover:border-white/10 shadow-xl">
                <div className="flex flex-row items-start gap-4 md:gap-6">
                  {/* Number Badge - Smaller on Mobile */}
                  <div className={`shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br ${phase.color} flex items-center justify-center text-white text-lg md:text-2xl font-bold md:font-black shadow-lg ${phase.glow}`}>
                    {phase.number}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                      <span className={`text-lg md:text-xl bg-gradient-to-r ${phase.color} bg-clip-text text-transparent`}>
                        {phase.icon}
                      </span>
                      <h3 className="text-xl md:text-2xl font-semibold md:font-bold text-white tracking-tight leading-none">
                        {phase.title}
                      </h3>
                    </div>

                    <ul className="space-y-2 md:space-y-4">
                      {phase.points.map((point, pIndex) => (
                        <li key={pIndex} className="flex items-start gap-3 text-slate-400 group-hover:text-slate-200 transition-colors">
                          <div className={`mt-2 w-1 h-1 rounded-full bg-gradient-to-r ${phase.color} shrink-0`} />
                          <span className="text-sm md:text-[15px] font-normal md:font-medium leading-snug">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Results Summary Box - Refined for Mobile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 md:mt-20"
        >
          <div className="relative overflow-hidden rounded-3xl md:rounded-[2.5rem] bg-slate-900/40 border border-white/5 p-8 md:p-12 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 via-transparent to-blue-500/5 pointer-events-none" />
            
            <div className="relative z-10 text-center max-w-4xl mx-auto">
              <h3 className="text-xl md:text-3xl font-semibold md:font-bold text-white mb-8 md:mb-10">
                From Guesswork to Predictable Growth
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-6 items-center">
                <div className="flex flex-col items-center">
                  <div className="text-3xl md:text-4xl font-bold md:font-black text-emerald-400 mb-1 md:mb-2 italic">3-6 Mo</div>
                  <div className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] md:tracking-[0.2em] text-slate-500 font-semibold md:font-bold">Implementation Time</div>
                </div>
                
                <div className="flex flex-col items-center border-y md:border-y-0 md:border-x border-white/5 py-6 md:py-0">
                  <div className="text-3xl md:text-4xl font-bold md:font-black text-blue-400 mb-1 md:mb-2 italic">80%</div>
                  <div className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] md:tracking-[0.2em] text-slate-500 font-semibold md:font-bold">Revenue Increase</div>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="text-3xl md:text-4xl font-bold md:font-black text-purple-400 mb-1 md:mb-2 italic">24/7</div>
                  <div className="text-[10px] md:text-[11px] uppercase tracking-[0.15em] md:tracking-[0.2em] text-slate-500 font-semibold md:font-bold">Automated Systems</div>
                </div>
              </div>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#apply"
                className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-white text-[#0a0f1a] px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-base md:text-lg transition-all mt-10 md:mt-12 hover:bg-emerald-400 shadow-xl shadow-emerald-500/10"
              >
                Start Your Implementation →
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RevenueFramework;