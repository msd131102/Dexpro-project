import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaAd, 
  FaFunnelDollar, 
  FaRobot, 
  FaDatabase, 
  FaChartBar, 
  FaChartLine,
  FaArrowRight
} from 'react-icons/fa';

const RevenueInfrastructure = () => {
  const infrastructure = [
    {
      icon: <FaAd />,
      title: "Paid Acquisition Systems",
      description: "Multi-channel ad campaigns with proper tracking, attribution, and optimization rules that scale."
    },
    {
      icon: <FaFunnelDollar />,
      title: "Conversion Funnel Design",
      description: "End-to-end funnel architecture with landing pages, forms, and conversion rate optimization."
    },
    {
      icon: <FaRobot />,
      title: "Automation Workflows",
      description: "Email sequences, SMS campaigns, and behavioral triggers that nurture leads automatically."
    },
    {
      icon: <FaDatabase />,
      title: "CRM Integration",
      description: "Customer relationship management setup with proper data flow and sales process automation."
    },
    {
      icon: <FaChartBar />,
      title: "Performance Dashboards",
      description: "Real-time analytics and reporting that show exactly what's working and what needs improvement."
    },
    {
      icon: <FaChartLine />,
      title: "Revenue Forecasting",
      description: "Predictive models that help you plan inventory, hiring, and cash flow with confidence."
    }
  ];

  return (
    <section className="bg-[#0a0f1a] py-24 relative overflow-hidden" id="capabilities">
      {/* Decorative Blur Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Execution
            <span className="block text-emerald-400 mt-2">Capabilities</span>
          </h2>
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            We don't just give you strategy—we build the complete technical infrastructure that makes revenue predictable and scalable.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {infrastructure.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-slate-900/40 backdrop-blur-sm p-8 rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all duration-300 group shadow-xl"
            >
              <div className="bg-emerald-500/10 w-14 h-14 rounded-2xl flex items-center justify-center text-emerald-400 text-2xl mb-6 group-hover:bg-emerald-500 group-hover:text-slate-900 transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed font-light">
                {item.description}
              </p>
              
              <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-500/70 font-bold">Infrastucture Ready</span>
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                   <svg className="w-3.5 h-3.5 text-emerald-400 font-bold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Value Prop & Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-gradient-to-br from-slate-900 to-[#0b1120] p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              
              {/* Text Side */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                  Everything You Need for Predictable Revenue
                </h3>
                <p className="text-slate-400 mb-8 leading-relaxed font-light">
                  Most agencies give you strategy and walk away. We build the complete technical infrastructure 
                  that actually executes the strategy. This means you get systems that work 24/7, not just 
                  recommendations that sit in a folder.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 mb-10">
                  {[
                    "No technical headaches",
                    "Works with existing tools",
                    "Team training included",
                    "Ongoing support"
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      <span className="text-slate-300 text-sm font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
                <a
                  href="#apply"
                  className="inline-flex items-center gap-3 bg-emerald-500 text-slate-950 px-8 py-4 rounded-full font-bold text-base hover:bg-emerald-400 transition-all hover:scale-105"
                >
                  Get Your Infrastructure Built <FaArrowRight className="text-sm" />
                </a>
              </div>
              
              {/* Timeline Side */}
              <div className="bg-slate-900/50 p-8 rounded-3xl border border-white/5">
                <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-8">Implementation Timeline</h4>
                <div className="space-y-6">
                  {[
                    { label: "Phase 1: Foundation", time: "14 days" },
                    { label: "Phase 2: Systems Build", time: "21 days" },
                    { label: "Phase 3: Testing & Launch", time: "10 days" }
                  ].map((phase, i) => (
                    <div key={i} className="flex justify-between items-center group">
                      <span className="text-slate-400 font-light group-hover:text-slate-200 transition-colors">{phase.label}</span>
                      <span className="w-12 h-px bg-slate-800 hidden sm:block"></span>
                      <span className="text-emerald-400 font-medium font-mono text-sm">{phase.time}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-6 border-t border-white/5">
                    <span className="text-white font-bold">Total Time</span>
                    <span className="text-emerald-400 font-bold text-xl md:text-2xl">45 days</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RevenueInfrastructure;