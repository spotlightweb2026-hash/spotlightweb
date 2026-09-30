import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mic2, Sparkles, Video, ArrowRight } from 'lucide-react';

const AuthorityOverview = () => {
  const highlights = [
    'Trained C-suite executives at Microsoft, HSBC, and Fortune 500 multinationals.',
    'Former National Media Presenter & International Keynote Speaker.',
    'Specialist in High-Stakes Investor Pitches, TEDx talks, and Crisis Interviews.',
    'Proven Voice & Narrative Architecture formula engineered over 12+ years.'
  ];

  return (
    <section id="about" className="py-24 bg-white text-slate-900 relative overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Column */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-[420px]">
              {/* Background Geometric Accent */}
              <div className="absolute -top-6 -left-6 w-full h-full bg-[#1A46B8]/10 rounded-3xl -rotate-3 transition-transform duration-500 group-hover:rotate-0"></div>
              
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-slate-950">
                <img 
                  src="/assets/images/ravisha-speaker.jpg" 
                  alt="Ravisha Agrawal Speaking"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" 
                />
                
                {/* Floating Quote Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white">
                  <p className="text-xs italic text-slate-700 font-medium">
                    "When you speak from authority rather than anxiety, the entire room recalibrates to your frequency."
                  </p>
                  <div className="mt-2 text-[11px] font-black uppercase tracking-wider text-[#1A46B8]">
                    — Ravisha Agrawal
                  </div>
                </div>
              </div>

              {/* Floating Pill Badge */}
              <div className="absolute -top-4 -right-4 bg-amber-400 text-slate-950 font-black text-xs px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 border-2 border-white">
                <Sparkles size={14} /> Master Executive Coach
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col space-y-6 text-left"
          >
            {/* Pill Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-[#1A46B8]/10 text-[#1A46B8] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest w-fit">
              <span>✦</span> The Architect of Executive Voice
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Great leaders don't just speak. <br />
              <span className="text-[#1A46B8]">They command the room.</span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
              Most professionals spend years perfecting their technical brilliance, but when the spotlight turns to them—at an all-hands meeting, an investor pitch, or an international keynote—their voice fails to convey their true caliber.
            </p>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
              At <strong>Stage & Spotlight</strong>, Ravisha Agrawal deconstructs the psychology of high-stakes vocal delivery, body language, and strategic narrative design. We turn hesitations into magnetic conviction.
            </p>

            {/* Checklist */}
            <div className="space-y-3 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base font-semibold text-slate-800">{item}</span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a 
                href="#apply"
                className="inline-flex items-center gap-2.5 bg-[#1A46B8] hover:bg-[#12348A] text-white font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Apply for Private Coaching <ArrowRight size={16} />
              </a>
              <a 
                href="#process"
                className="inline-flex items-center gap-2 text-slate-700 hover:text-[#1A46B8] font-bold px-6 py-4 rounded-full hover:bg-slate-100 transition-colors"
              >
                Explore The Methodology →
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AuthorityOverview;
