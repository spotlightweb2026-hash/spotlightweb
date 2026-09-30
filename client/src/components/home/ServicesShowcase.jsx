import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Rocket, ShieldCheck, HeartHandshake, Mic, ArrowRight } from 'lucide-react';

const programs = [
  {
    title: 'Founders & CEOs',
    slug: 'founders',
    icon: Rocket,
    tag: 'Fundraising & Vision',
    color: '#1A46B8',
    desc: 'Pitch with unshakeable conviction. Command investor rooms, lead global all-hands, and anchor market authority.',
    perks: ['Term sheet pitch mastery', 'Stage presence calibration', 'Media interview control']
  },
  {
    title: 'C-Suite Executives',
    slug: 'executives',
    icon: ShieldCheck,
    tag: 'Boardroom Gravitas',
    color: '#7E22CE',
    desc: 'Transform raw expertise into boardroom presence. Learn the vocal pacing, silence control, and posture of elite leaders.',
    perks: ['Executive poise under pressure', 'Crisis communications prep', 'Keynote & panel dominance']
  },
  {
    title: 'Next-Gen & Parents',
    slug: 'parents',
    icon: HeartHandshake,
    tag: 'Youth Confidence',
    color: '#EA580C',
    desc: 'Empower the next generation with articulate confidence, pageant presence, debater agility, and natural self-belief.',
    perks: ['Eradicate stage fright', 'Clear diction & articulation', 'Debate & interview poise']
  }
];

const ServicesShowcase = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 text-slate-900 relative">
      <div className="max-w-[1240px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#1A46B8]/10 text-[#1A46B8] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4">
            <span>✦</span> Signature Programs
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Tailored Coaching for High-Stakes Arenas
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Every room demands a different vocal frequency. Select your track to unlock private 1:1 bespoke coaching.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((prog, idx) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200/80 hover:border-[#1A46B8]/50 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 group"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-6">
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110"
                      style={{ backgroundColor: prog.color }}
                    >
                      <Icon size={26} />
                    </div>
                    <span className="text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                      {prog.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-[#1A46B8] transition-colors">
                    {prog.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {prog.desc}
                  </p>

                  <div className="space-y-2.5 pt-2 border-t border-slate-100 mb-8">
                    {prog.perks.map((perk, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <span className="text-amber-500 font-bold">✦</span> {perk}
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/services/${prog.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full font-bold text-sm bg-slate-100 hover:bg-[#1A46B8] text-slate-800 hover:text-white transition-all duration-300 group-hover:shadow-md"
                >
                  View Curriculum & Details <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ServicesShowcase;
