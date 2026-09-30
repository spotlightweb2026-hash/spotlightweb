import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, Eye, ShieldAlert, Trophy } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: Volume2,
    title: 'Voice & Pitch Architecture',
    desc: 'We map your vocal tone, eliminating monotone delivery, vocal fry, and filler words. We calibrate your optimal pitch for authority.'
  },
  {
    num: '02',
    icon: Eye,
    title: 'Stage Presence & Spatial Mastery',
    desc: 'Learn how to move across a stage, command physical space, use micro-pauses, and hold unbroken eye contact that captivates audiences.'
  },
  {
    num: '03',
    icon: ShieldAlert,
    title: 'High-Pressure Q&A & Crisis Control',
    desc: 'Simulate aggressive investor questions, tough media interviews, and unexpected tech failures. Master the art of the unflappable pivot.'
  },
  {
    num: '04',
    icon: Trophy,
    title: 'Keynote & Presentation Delivery',
    desc: 'Polish your signature keynote speech to perfection with live feedback, telemetry analysis, and rehearsal until it feels instinctive.'
  }
];

const MethodologyProcess = () => {
  return (
    <section id="process" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1240px] mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 bg-white/10 text-amber-400 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4 border border-white/10">
            <span>✦</span> The 4-Stage Methodology
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            How We Build Unshakeable Authority
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg font-normal">
            A battle-tested coaching framework engineered for executives, founders, and leaders who cannot afford to be overlooked.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="bg-white/[0.04] border border-white/10 rounded-3xl p-8 hover:bg-white/[0.08] hover:border-amber-400/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-3xl font-black text-white/20 group-hover:text-amber-400/50 transition-colors">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-amber-400/10 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon size={22} />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center text-xs font-semibold text-amber-400">
                  <span>Phase {step.num} Active</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default MethodologyProcess;
