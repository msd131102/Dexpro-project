import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaChartLine } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#0b1120] border-t border-slate-800/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">
          
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/5">
                <FaChartLine className="text-lg" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Dexpro Growth Systems
              </h3>
            </div>
            
            <p className="text-slate-400 leading-relaxed mb-8 max-w-sm">
              Building predictable revenue systems for growing businesses. 
              Stop leaving revenue to chance and start building systems that scale.
            </p>

            <div className="flex gap-4">
              {[
                { icon: <FaFacebook />, link: "#" },
                { icon: <FaTwitter />, link: "#" },
                { icon: <FaLinkedin />, link: "#" },
                { icon: <FaInstagram />, link: "#" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.link}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-full bg-slate-800/50 border border-slate-700 text-slate-400 flex items-center justify-center hover:bg-emerald-500 hover:text-slate-900 transition-all duration-300"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-white font-bold text-lg mb-8 relative inline-block">
              How It Works
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-emerald-500 rounded-full"></span>
            </h4>
            <ul className="space-y-4">
              {[
                { name: "Our Framework", href: "#how-it-works" },
                { name: "Process", href: "#process" },
                { name: "Who We Work With", href: "#who-we-work-with" },
                { name: "Apply Now", href: "#apply" }
              ].map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-slate-400 hover:text-emerald-400 hover:translate-x-1 transition-all duration-200 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-white font-bold text-lg mb-8 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-emerald-500 rounded-full"></span>
            </h4>
            <div className="space-y-5">
              <a href="mailto:hello@dexpro.com" className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/10 transition-colors">
                  <FaEnvelope />
                </div>
                <span className="text-slate-400 group-hover:text-white transition-colors">hello@dexpro.com</span>
              </a>
              
              <a href="tel:+919876543210" className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/10 transition-colors">
                  <FaPhone />
                </div>
                <span className="text-slate-400 group-hover:text-white transition-colors">+91 98765 43210</span>
              </a>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 mt-1 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center text-emerald-400">
                  <FaMapMarkerAlt />
                </div>
                <span className="text-slate-400 leading-relaxed">
                  Mumbai, Maharashtra<br />
                  India
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-slate-800/60"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-sm">
              © 2024 Dexpro Growth Systems. All rights reserved.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((policy) => (
                <a 
                  key={policy}
                  href="#" 
                  className="text-slate-500 hover:text-emerald-400 transition-colors"
                >
                  {policy}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;