import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaCheckCircle, FaRocket, FaClock, FaChartBar } from 'react-icons/fa';

const ApplicationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    revenue: '',
    challenge: '',
    timeline: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Logic for applicationAPI.submitApplication(formData) goes here
      await new Promise(resolve => setTimeout(resolve, 1500)); // Mock delay
      setIsSubmitted(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = "w-full px-5 py-3.5 bg-slate-900/50 border border-slate-700/50 rounded-xl text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all duration-300 text-base font-normal";

  if (isSubmitted) {
    return (
      <section className="bg-[#0a0f1a] py-24 px-6" id="apply">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center bg-slate-900/40 backdrop-blur-xl border border-emerald-500/20 p-10 md:p-16 rounded-[2.5rem] shadow-2xl"
          >
            <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaCheckCircle className="text-emerald-400 text-4xl" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Application Received</h2>
            <p className="text-slate-400 text-lg">Thanks! Our strategy team will review your details and contact you within 24 hours.</p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#0a0f1a] py-24 relative overflow-hidden px-6" id="apply">
      {/* Background Accents */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold mb-6 uppercase tracking-widest">
            limited availability
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Apply for Your 
            <span className="block text-emerald-400 mt-2 italic font-medium">Growth Strategy Call</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Fill this quick form and our team will analyze your business before we jump on a call.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900/30 backdrop-blur-xl border border-white/5 p-8 md:p-12 rounded-[2.5rem] shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                <input name="name" required value={formData.name} onChange={handleChange} placeholder="Full Name" className={inputClasses} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Work Email</label>
                <input name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="gmail@company.com" className={inputClasses} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Company</label>
                <input name="company" required value={formData.company} onChange={handleChange} placeholder="Company Name" className={inputClasses} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Annual Revenue</label>
                <select name="revenue" required value={formData.revenue} onChange={handleChange} className={inputClasses}>
                  <option value="" disabled className="bg-[#0a0f1a]">Select Revenue Range</option>
                  <option value="Under ₹20L" className="bg-[#0a0f1a]">Under ₹20L</option>
                  <option value="₹20L - ₹50L" className="bg-[#0a0f1a]">₹20L - ₹50L</option>
                  <option value="₹50L - ₹1Cr" className="bg-[#0a0f1a]">₹50L - ₹1Cr</option>
                  <option value="₹1Cr+" className="bg-[#0a0f1a]">₹1Cr+</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Biggest Revenue Challenge</label>
              <textarea name="challenge" required rows={4} value={formData.challenge} onChange={handleChange} placeholder="Tell us about your current growth bottlenecks..." className={`${inputClasses} resize-none`} />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Implementation Timeline</label>
              <select name="timeline" required value={formData.timeline} onChange={handleChange} className={inputClasses}>
                <option value="" disabled className="bg-[#0a0f1a]">When are you looking to start?</option>
                <option value="ASAP" className="bg-[#0a0f1a]">ASAP</option>
                <option value="1-2 weeks" className="bg-[#0a0f1a]">1-2 weeks</option>
                <option value="1 month" className="bg-[#0a0f1a]">1 month</option>
                <option value="2-3 months" className="bg-[#0a0f1a]">2-3 months</option>
              </select>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl text-sm text-center font-medium">
                {error}
              </motion.div>
            )}

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto bg-emerald-500 text-[#0a0f1a] px-10 py-5 rounded-full font-bold text-lg inline-flex items-center justify-center gap-3 hover:bg-emerald-400 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 transition-all shadow-xl shadow-emerald-500/20"
              >
                {isSubmitting ? 'Sending Details...' : 'Submit Application'} 
                <FaPaperPlane className={isSubmitting ? 'animate-pulse' : ''} />
              </button>
            </div>
          </form>
        </motion.div>

        {/* Form Trust Indicators */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60">
           <div className="flex items-center justify-center gap-3 text-slate-300 text-sm">
              <FaClock className="text-emerald-500" /> 100% Free Consultation
           </div>
           <div className="flex items-center justify-center gap-3 text-slate-300 text-sm border-y md:border-y-0 md:border-x border-white/5 py-4 md:py-0">
              <FaRocket className="text-emerald-500" /> Tailored Growth Roadmap
           </div>
           <div className="flex items-center justify-center gap-3 text-slate-300 text-sm">
              <FaChartBar className="text-emerald-500" /> No Sales Tactics
           </div>
        </div>
      </div>
    </section>
  );
};

export default ApplicationForm;