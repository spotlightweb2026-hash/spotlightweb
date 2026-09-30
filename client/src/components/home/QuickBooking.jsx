import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Sparkles, Clock, ShieldCheck } from 'lucide-react';

const QuickBooking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'founder',
    goal: '',
    timeline: 'immediate'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="apply" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 text-white relative overflow-hidden">
      {/* Decorative Stage Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-[1100px] mx-auto px-6 relative z-10">
        <div className="bg-slate-900/90 border border-white/15 rounded-3xl sm:rounded-[40px] p-8 sm:p-14 shadow-2xl backdrop-blur-xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-5 text-left space-y-6">
              <div className="inline-flex items-center gap-2 bg-amber-400 text-slate-950 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                <Sparkles size={14} /> Confidential Application
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                Unlock Your Voice. <br />
                <span className="text-[#FFB800]" style={{ fontFamily: "'Caveat', cursive", fontSize: '1.25em' }}>
                  Own The Stage.
                </span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Admission to Ravisha Agrawal's private coaching cohorts is intentionally limited to maintain intensive 1:1 attention.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 font-medium">
                  <ShieldCheck className="text-amber-400 w-5 h-5 shrink-0" />
                  <span>Strict NDA & Executive Confidentiality Guaranteed</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 font-medium">
                  <Clock className="text-blue-400 w-5 h-5 shrink-0" />
                  <span>Only 5 New Advisory Slots Open for Q3</span>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/5 border border-emerald-500/30 rounded-3xl p-8 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Application Received</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    Thank you, <strong>{formData.name}</strong>. Our executive coaching team will review your profile and reach out within 24 business hours to schedule your strategy assessment.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-amber-400 hover:underline pt-2"
                  >
                    Submit another inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input 
                        type="text" 
                        required 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input 
                        type="email" 
                        required 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="e.g. sarah@venture.com"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Your Role / Stage *
                      </label>
                      <select 
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="w-full bg-[#131B2E] border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="founder">Founder / CEO (Fundraising / Keynotes)</option>
                        <option value="executive">C-Suite / Senior Executive</option>
                        <option value="speaker">Keynote Speaker / TEDx Candidate</option>
                        <option value="parent">Parent / Next-Gen Speaker</option>
                        <option value="other">Other High-Stakes Professional</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                        Desired Timeline
                      </label>
                      <select 
                        value={formData.timeline}
                        onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                        className="w-full bg-[#131B2E] border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="immediate">Immediate (Next 14 Days)</option>
                        <option value="month">Within 1 Month</option>
                        <option value="quarter">This Quarter</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Primary Speaking Challenge or Goal *
                    </label>
                    <textarea 
                      required
                      rows={3}
                      value={formData.goal}
                      onChange={(e) => setFormData({...formData, goal: e.target.value})}
                      placeholder="e.g., Upcoming Series B pitch, TEDx talk, or all-hands keynote speech..."
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-8 rounded-full font-black text-sm uppercase tracking-wider bg-gradient-to-r from-[#0C46CD] to-[#1258F2] hover:from-[#1258F2] hover:to-[#0C46CD] text-white shadow-xl hover:shadow-[0_10px_30px_rgba(14,81,222,0.5)] border border-white/20 transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-[1.01]"
                  >
                    <span>Submit Confidential Application</span>
                    <Send size={15} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default QuickBooking;
