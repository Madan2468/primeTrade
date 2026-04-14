import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Zap, Target, ArrowRight } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary-500/20 text-primary-400 text-sm font-bold mb-8"
        >
          <Zap size={16} className="fill-current" />
          <span>V3.0 IS NOW LIVE</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-6xl md:text-8xl font-black mb-6 leading-tight max-w-5xl"
        >
          Master your <span className="text-gradient">Financial Mission</span> with Precision.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl text-obsidian-400 max-w-2xl mb-12"
        >
          The storytelling task management platform designed for traders who value speed, 
          security, and AI-driven insights. Organize your operations like a global command center.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row gap-6"
        >
          <Link to="/register" className="btn-primary px-10 py-4 text-lg flex items-center gap-3 group">
            Commence Mission <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="btn-ghost px-10 py-4 text-lg">
            View Protocol
          </button>
        </motion.div>
      </section>

      {/* Feature Grid */}
      <section className="container mx-auto px-6 py-32 grid md:grid-cols-3 gap-8">
        {[
          { icon: Shield, title: "Vault-Grade Security", desc: "Military-grade encryption for all your strategic trade data." },
          { icon: Zap, title: "Instant Execution", desc: "Zero-latency response times across the entire platform ecosystem." },
          { icon: Target, title: "Strategic Precision", desc: "Leverage AI-driven analytics to hit every operational target." }
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass p-10 rounded-3xl hover:border-primary-500/30 transition-colors group"
          >
            <div className="w-14 h-14 bg-primary-500/10 rounded-2xl flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 transition-transform">
              <feature.icon size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
            <p className="text-obsidian-400 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
};
