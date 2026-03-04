import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaMoneyBillWave, FaCogs, FaUsers } from 'react-icons/fa';

const StatsSection = () => {
  const stats = [
    {
      icon: <FaUsers />,
      number: "90%",
      label: "Client Retention",
      description: "Our clients stay with us because we deliver results",
      accent: "from-emerald-500/20"
    },
    {
      icon: <FaMoneyBillWave />,
      number: "₹12Cr+",
      label: "Revenue Generated",
      description: "Total revenue generated for our clients",
      accent: "from-blue-500/20"
    },
    {
      icon: <FaCogs />,
      number: "45+",
      label: "Systems Built",
      description: "Custom revenue systems implemented",
      accent: "from-emerald-500/20"
    },
    {
      icon: <FaTrophy />,
      number: "3+ Years",
      label: "Average Partnership",
      description: "Long-term relationships with our clients",
      accent: "from-blue-500/20"
    }
  ];

  return (
    <section className="bg-[#0a0f1a] py-24 relative overflow-hidden">
      {/* Background Decorative Blurs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Proven Results That
            <span className="block text-emerald-400 font-medium mt-1">Speak for Themselves</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            We don't just talk about growth—we deliver it consistently across industries and business models.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="h-full bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2rem] p-8 text-center transition-all duration-500 group-hover:border-emerald-500/30 group-hover:bg-slate-900/60 shadow-2xl">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.accent} to-transparent flex items-center justify-center text-emerald-400 text-2xl mx-auto mb-6 border border-white/5 transition-transform duration-500 group-hover:scale-110`}>
                  {stat.icon}
                </div>
                
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tighter"
                >
                  {stat.number}
                </motion.div>
                
                <div className="text-lg font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {stat.label}
                </div>
                
                <p className="text-slate-400 text-sm font-light leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Bento-Style Box */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-slate-900/40 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
             {/* Inner Glow */}
             <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 via-transparent to-blue-500/5 pointer-events-none" />
             
             <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-10 text-center relative z-10">
              What Our Clients Say
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              {[
                { quote: "Revenue doubled in 6 months", author: "E-commerce Brand" },
                { quote: "Finally predictable growth", author: "SaaS Company" },
                { quote: "Best investment we made", author: "Service Business" }
              ].map((testimonial, i) => (
                <div key={i} className="text-center group">
                  <div className="text-xl md:text-2xl font-light text-slate-200 mb-4 italic leading-relaxed group-hover:text-white transition-colors">
                    "{testimonial.quote}"
                  </div>
                  <div className="text-emerald-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                    <span className="w-4 h-px bg-emerald-500/30"></span>
                    {testimonial.author}
                    <span className="w-4 h-px bg-emerald-500/30"></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;