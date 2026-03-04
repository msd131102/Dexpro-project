import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaDraftingCompass, FaCogs, FaChartLine, FaChevronRight } from 'react-icons/fa';

const ProcessTimeline = () => {
  const process = [
    {
      step: 1,
      title: "Growth Audit",
      icon: <FaSearch />,
      duration: "14 days",
      description: "We analyze your current systems, revenue streams, and growth bottlenecks. This includes deep-dive into your marketing, sales, and operational processes.",
      deliverables: ["Revenue audit report", "System gap analysis", "Growth opportunity map"]
    },
    {
      step: 2,
      title: "System Design",
      icon: <FaDraftingCompass />,
      duration: "21 days",
      description: "Based on the audit, we design custom revenue systems for your business. This includes funnel architecture, automation workflows, and performance tracking.",
      deliverables: ["Custom framework design", "Technology stack plan", "Implementation roadmap"]
    },
    {
      step: 3,
      title: "Implementation",
      icon: <FaCogs />,
      duration: "45 days",
      description: "We build and deploy all the systems, from landing pages to CRM automation. Our team handles the technical setup while your team focuses on running the business.",
      deliverables: ["Live revenue systems", "Team training sessions", "Documentation"]
    },
    {
      step: 4,
      title: "Optimization & Scale",
      icon: <FaChartLine />,
      duration: "Ongoing",
      description: "After launch, we continuously monitor and optimize your systems based on real data. This includes A/B testing, performance tuning, and scaling what works.",
      deliverables: ["Monthly performance reports", "Optimization recommendations", "System upgrades"]
    }
  ];

  return (
    <section className="bg-white py-24 relative overflow-hidden" id="process">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Our Proven
            <span className="block text-emerald-400 font-medium mt-1 italic">4-Phase Process Timeline</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            We follow a structured approach to ensure your revenue systems are built correctly and deliver measurable results.
          </p>
        </motion.div>

        <div className="relative">
          {/* Thin, elegant timeline line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-800 transform -translate-x-1/2"></div>

          {process.map((item, index) => (
            <div key={index} className={`relative mb-16 lg:mb-28 flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center`}>
              
              {/* Refined Step Indicator */}
              <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-[#0a0f1a] border border-slate-700 items-center justify-center z-20">
                <span className="text-emerald-500 text-xs font-bold tracking-tighter">{String(item.step).padStart(2, '0')}</span>
              </div>

              {/* Content Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="w-full lg:w-[46%] group"
              >
                <div className="relative p-7 md:p-9 rounded-3xl bg-white border border-slate-200 hover:border-emerald-500/30 transition-all duration-500 shadow-sm">
                  <div className={`flex items-start gap-5 mb-6 ${index % 2 === 0 ? '' : 'lg:flex-row-reverse lg:text-right'}`}>
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center text-emerald-400 text-xl">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-1 tracking-tight">
                        {item.title}
                      </h3>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-500/70">
                        {item.duration}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-600 font-normal leading-relaxed mb-8 text-sm md:text-base">
                    {item.description}
                  </p>

                  <div className="pt-6 border-t border-slate-200">
                    <div className={`grid grid-cols-1 gap-y-3 ${index % 2 === 0 ? '' : 'lg:items-end'}`}>
                      {item.deliverables.map((deliverable, dIndex) => (
                        <div key={dIndex} className={`flex items-center gap-3 ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                          <div className="w-1 h-1 rounded-full bg-emerald-500/40"></div>
                          <span className="text-xs md:text-sm text-slate-700 font-medium">{deliverable}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="hidden lg:block lg:w-[8%]"></div>
              <div className="hidden lg:block lg:w-[46%]"></div>
            </div>
          ))}
        </div>

        {/* Timeline Summary Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white backdrop-blur-sm"
        >
          <div className="grid lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <div className="lg:col-span-3 p-8 md:p-12">
               <h3 className="text-xl font-bold text-slate-900 mb-8 tracking-tight text-center lg:text-left uppercase text-[13px] tracking-[0.2em] opacity-70">
                Timeline Breakdown
              </h3>
              <div className="space-y-6">
                {[
                  { label: "Discovery & Audit", time: "2 weeks" },
                  { label: "System Design", time: "3 weeks" },
                  { label: "Full Implementation", time: "6-7 weeks" }
                ].map((row, i) => (
                  <div key={i} className="flex justify-between items-center group">
                    <span className="text-slate-600 font-light group-hover:text-slate-800 transition-colors">{row.label}</span>
                    <span className="w-12 h-px bg-slate-800 hidden sm:block"></span>
                    <span className="text-emerald-400 font-medium font-mono text-sm">{row.time}</span>
                  </div>
                ))}
                <div className="pt-6 mt-6 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-slate-900 font-semibold">Total Time to Results</span>
                  <span className="text-emerald-400 font-bold text-xl">12 weeks</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 p-8 md:p-12 bg-emerald-500/[0.02]">
              <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-8">What You Get</h4>
              <ul className="space-y-4">
                {[
                  "Complete revenue infrastructure",
                  "Team training & documentation",
                  "Ongoing optimization support",
                  "Performance dashboards"
                ].map((text, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <FaChevronRight className="text-[8px] text-emerald-500/50" />
                    <span className="text-slate-700 text-sm font-light">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessTimeline;