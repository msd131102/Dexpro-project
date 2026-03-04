import React from 'react';
import { motion } from 'framer-motion';
import { FaBullseye, FaMoneyBillWave, FaChartLine, FaSearchDollar, FaArrowRight } from 'react-icons/fa';

const RevenueProblems = () => {
  const problems = [
    {
      icon: <FaBullseye />,
      title: "Inconsistent Leads",
      description: "Lead quality and volume change every week, making predictable growth impossible.",
      accent: "from-blue-500/20"
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Wasted Ad Spend",
      description: "Budgets are consumed across channels without clear return visibility.",
      accent: "from-emerald-500/20"
    },
    {
      icon: <FaChartLine />,
      title: "Unpredictable Revenue",
      description: "Revenue jumps and drops unexpectedly, creating stress and poor planning.",
      accent: "from-purple-500/20"
    },
    {
      icon: <FaSearchDollar />,
      title: "Lack of Tracking",
      description: "Without proper attribution and dashboards, decisions are made on guesswork.",
      accent: "from-rose-500/20"
    }
  ];

  return (
    <section className="bg-white py-24 relative overflow-hidden" id="how-it-works">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Your Revenue Shouldn't Be a <span className="text-rose-500 italic">Gamble</span>
            <span className="block text-emerald-500 mt-2 font-medium">Build Predictable Systems Instead</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Most businesses are trying to solve revenue problems with marketing tactics when they need infrastructure. 
            We build the systems that make revenue predictable.
          </p>
        </motion.div>

        {/* Problem Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              <div className="h-full bg-white border border-slate-200 p-8 rounded-[2rem] transition-all duration-500 group-hover:border-emerald-500/30 shadow-sm">
                {/* Icon with gradient background */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${problem.accent} to-transparent flex items-center justify-center text-emerald-500 text-2xl mb-6 border border-slate-200 group-hover:scale-110 transition-transform`}>
                  {problem.icon}
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                  {problem.title}
                </h3>
                
                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light">
                  {problem.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* The Solution Banner - Modern Bento Style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-30 transition-opacity" />
          
          <div className="relative bg-white border border-slate-200 p-8 md:p-12 rounded-[2.5rem] overflow-hidden">
            {/* Subtle Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            
            <div className="flex flex-col lg:flex-row items-center gap-10 relative z-10">
              <div className="flex-1 text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 leading-tight">
                  The Solution Isn't More Marketing.<br />
                  <span className="text-emerald-500">It's Better Systems.</span>
                </h3>
                <p className="text-slate-600 text-sm md:text-base mb-8 max-w-2xl leading-relaxed font-light">
                  We transform inconsistent revenue into predictable growth by building the infrastructure 
                  that most businesses skip — because it's complex, time-consuming, and requires expertise.
                </p>
                <a
                  href="#framework"
                  className="inline-flex items-center gap-3 bg-emerald-500 text-slate-950 px-8 py-4 rounded-full font-bold text-base transition-all hover:bg-emerald-400 hover:scale-105 shadow-lg shadow-emerald-500/20"
                >
                  See Our Framework <FaArrowRight className="text-sm" />
                </a>
              </div>

              {/* Decorative Visual Element */}
              <div className="hidden lg:flex flex-col gap-4 w-1/3">
                 <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      transition={{ duration: 2, delay: 0.5 }}
                      className="h-full bg-emerald-500" 
                    />
                 </div>
                 <div className="h-2 w-[70%] bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      transition={{ duration: 1.5, delay: 0.8 }}
                      className="h-full bg-blue-500" 
                    />
                 </div>
                 <div className="h-2 w-[85%] bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      transition={{ duration: 1.8, delay: 1.1 }}
                      className="h-full bg-emerald-400" 
                    />
                 </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RevenueProblems;