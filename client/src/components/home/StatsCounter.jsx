import React from 'react';
import { motion } from 'framer-motion';
import { Award, Globe2, Users, Mic } from 'lucide-react';

const stats = [
  { icon: Users, value: '500+', label: 'Executives & Founders Coached', sub: 'Across Silicon Valley, APAC & EMEA' },
  { icon: Mic, value: '40+', label: 'Global Keynotes Delivered', sub: 'TEDx, Fortune 500 summits & conferences' },
  { icon: Globe2, value: '15+', label: 'Countries Represented', sub: 'Global clientele with international stage presence' },
  { icon: Award, value: '98%', label: 'Executive Transformation Rate', sub: 'Measurable authority, voice & delivery shift' }
];

const StatsCounter = () => {
  return (
    <section className="py-20 bg-slate-950 text-white relative border-t border-b border-white/10 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1240px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-amber-400/40 rounded-3xl p-7 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/20 to-purple-600/20 text-amber-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon size={24} />
                </div>
                <div className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-1">
                  {stat.label}
                </div>
                <p className="text-xs text-slate-400">
                  {stat.sub}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
