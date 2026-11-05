import React from 'react';
import { motion } from 'framer-motion';

const TheSkillSection = () => {
  return (
    <section className="relative z-10 w-full bg-white text-slate-900 pt-20 sm:pt-28 pb-12 sm:pb-14 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* LEFT COLUMN: Visual Portrait Card with 3D Pop-Out Effect */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-full max-w-[400px] sm:max-w-[440px] pt-12 sm:pt-16">
              
              {/* 1. Royal Blue Backdrop Card (The 3D Frame) */}
              <div className="relative w-full h-[460px] sm:h-[500px] bg-[#124ce3] rounded-[2.5rem] overflow-hidden shadow-[0_25px_60px_-15px_rgba(18,76,227,0.35)]">
                
                {/* White Dot Grid Matrix (Top-Left) */}
                <motion.div
                  animate={{ y: [-3, 3, -3] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-8 left-8 grid grid-cols-6 gap-3.5 pointer-events-none opacity-40 z-0"
                >
                  {Array.from({ length: 42 }).map((_, i) => (
                    <motion.span
                      key={i}
                      animate={{
                        scale: [0.8, 1.25, 0.8],
                        opacity: [0.3, 0.9, 0.3],
                      }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: (i % 6) * 0.18,
                      }}
                      className="w-1.5 h-1.5 rounded-full bg-white block"
                    />
                  ))}
                </motion.div>

                {/* Golden Yellow Accent Dots (Right Column) */}
                <div className="absolute top-1/2 -translate-y-1/2 right-6 flex flex-col gap-6 pointer-events-none z-0">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.span 
                      key={i} 
                      animate={{ scale: [1, 1.25, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 3, repeat: Infinity, delay: i * 0.35, ease: "easeInOut" }}
                      className="w-2.5 h-2.5 rounded-full bg-[#FFB800] shadow-[0_0_10px_rgba(255,184,0,0.6)] block" 
                    />
                  ))}
                </div>
                {/* 2. Speaker GIF Video - Full height inside blue card */}
                <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-10">
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="w-auto h-full flex items-end justify-center"
                  >
                    <video 
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      className="h-full w-auto object-contain object-bottom pointer-events-none"
                      style={{ mixBlendMode: 'multiply' }}
                    >
                      <source src="/assets/video/skil.mp4" type="video/mp4" />
                      <source src="/assets/images/video/skil.mp4" type="video/mp4" />
                    </video>
                  </motion.div>
                </div>
              </div>

              {/* Floating Testimonial Quote Badge (Bottom Left) */}
              <motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="absolute -bottom-6 -left-3 sm:-left-6 z-20 bg-white rounded-2xl p-4 sm:p-5 shadow-[0_15px_35px_rgba(0,0,0,0.12)] border border-slate-100 max-w-[215px] sm:max-w-[230px]"
              >
                {/* Blue Double Quote Icon */}
                <div className="text-[#124ce3] mb-1">
                  <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804-.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"/>
                  </svg>
                </div>
                
                <p className="text-slate-800 text-sm font-semibold leading-tight">
                  Communication
                </p>
                <p className="text-slate-800 text-sm font-medium leading-tight">
                  is your{' '}
                  <span 
                    className="font-bold text-[#124ce3] text-lg inline-block relative px-1.5 origin-bottom-left -rotate-[2deg]"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    {/* Yellow Highlighter */}
                    <span 
                      className="absolute inset-x-0 bottom-[16%] h-[52%] bg-[#FEF08A]/90 -z-0 rounded-sm pointer-events-none"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">Superpower</span>
                    {/* Yellow Dashed Underline */}
                    <span 
                      className="absolute inset-x-0 -bottom-0.5 border-b-[2px] border-dashed border-[#F59E0B] pointer-events-none"
                      aria-hidden="true"
                    />
                  </span>
                </p>
              </motion.div>

            </div>
          </motion.div>


          {/* RIGHT COLUMN: Content & Narrative Architecture */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col text-left lg:pl-4"
          >
            {/* Header: The #1 Skill Nobody Ever Taught You */}
            <div className="mb-4">
              <div className="relative inline-block px-2 origin-bottom-left -rotate-[2deg]">
                {/* Yellow Highlighter Strip */}
                <span 
                  className="absolute inset-x-0 bottom-[16%] h-[52%] bg-[#FEF08A]/90 -z-0 rounded-sm pointer-events-none"
                  aria-hidden="true"
                />
                <span 
                  className="relative z-10 block text-4xl sm:text-5xl text-[#124ce3] font-bold leading-none tracking-wide"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  The #1 Skill
                </span>
                {/* Yellow Dashed Underline */}
                <span 
                  className="absolute inset-x-0 -bottom-1 border-b-[2.5px] border-dashed border-[#F59E0B] pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.15rem] font-black text-[#111827] tracking-tight leading-[1.12] mt-2 whitespace-normal lg:whitespace-nowrap">
                Nobody Ever Taught You
              </h2>
            </div>

            {/* Paragraph 1: Maths, Science, History */}
            <div className="mb-3.5 sm:mb-4 max-w-3xl">
              <p className="text-slate-800 text-lg sm:text-xl font-normal leading-snug">
                You were taught Maths. Science. History.
              </p>
              <div className="relative inline-block mt-1.5 px-2 origin-bottom-left -rotate-[1.5deg]">
                {/* Yellow Highlighter Strip */}
                <span 
                  className="absolute inset-x-0 bottom-[16%] h-[52%] bg-[#FEF08A]/90 -z-0 rounded-sm pointer-events-none"
                  aria-hidden="true"
                />
                <span 
                  className="relative z-10 text-2xl sm:text-3xl font-bold text-[#124ce3] italic block leading-snug"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  But never how to speak.
                </span>
                {/* Yellow Dashed Underline */}
                <span 
                  className="absolute inset-x-0 -bottom-1 border-b-[2px] border-dashed border-[#F59E0B] pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Paragraph 2: Every promotion, opportunity... */}
            <div className="mb-3 sm:mb-4 max-w-3xl">
              <p className="text-slate-800 text-lg sm:text-xl font-normal leading-snug whitespace-normal lg:whitespace-nowrap">
                And yet every promotion, every opportunity, every room that matters?
              </p>
              <div className="relative inline-block mt-1.5 px-2 origin-bottom-left -rotate-[1deg]">
                {/* Yellow Highlighter Strip */}
                <span 
                  className="absolute inset-x-0 bottom-[16%] h-[52%] bg-[#FEF08A]/90 -z-0 rounded-sm pointer-events-none"
                  aria-hidden="true"
                />
                <span 
                  className="relative z-10 text-2xl sm:text-3xl font-bold text-[#124ce3] italic block leading-snug"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  It goes to the person who communicates best.
                </span>
                {/* Yellow Dashed Underline */}
                <span 
                  className="absolute inset-x-0 -bottom-1 border-b-[2px] border-dashed border-[#F59E0B] pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* 3 Quote Statements with Blue Circle Quote Icons */}
            <div className="space-y-2.5 sm:space-y-3 mt-1 mb-4 max-w-2xl lg:max-w-3xl">
              
              {/* Quote 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-3.5 pb-2.5 border-b border-dashed border-slate-200"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#124ce3] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804-.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"/>
                  </svg>
                </div>
                <p className="text-slate-800 text-sm sm:text-base font-semibold leading-relaxed">
                  “I have so much inside it just doesn’t come out the way I want it to.”
                </p>
              </motion.div>

              {/* Quote 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center gap-3.5 pb-2.5 border-b border-dashed border-slate-200"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#124ce3] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804-.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"/>
                  </svg>
                </div>
                <p className="text-slate-800 text-sm sm:text-base font-semibold leading-relaxed">
                  “I know things. I just can’t get people to listen.”
                </p>
              </motion.div>

              {/* Quote 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-center gap-3.5 pb-2.5 border-b border-dashed border-slate-200"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#124ce3] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804-.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"/>
                  </svg>
                </div>
                <p className="text-slate-800 text-sm sm:text-base font-semibold leading-relaxed">
                  “I do 100% but somehow only 10% lands.”
                </p>
              </motion.div>

            </div>

            {/* Bottom Callout: Sound familiar? */}
            <div className="mt-4 sm:mt-5 mb-5 space-y-1">
              <h4 className="font-extrabold text-slate-900 text-lg sm:text-xl">
                Sound familiar?
              </h4>
              <p className="text-slate-800 text-base sm:text-lg font-medium">
                That is not a <strong className="text-[#124ce3] font-black">“YOU”</strong> problem.
              </p>
              <p className="text-slate-800 text-base sm:text-lg font-medium">
                That is a gap{' '}
                <span className="relative inline-block px-1.5 origin-bottom-left -rotate-[1.5deg]">
                  {/* Yellow Highlighter Strip */}
                  <span 
                    className="absolute inset-x-0 bottom-[16%] h-[52%] bg-[#FEF08A]/90 -z-0 rounded-sm pointer-events-none"
                    aria-hidden="true"
                  />
                  <span 
                    className="relative z-10 font-bold text-[#124ce3] italic text-xl sm:text-2xl"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    nobody ever filled for you.
                  </span>
                  {/* Yellow Dashed Underline */}
                  <span 
                    className="absolute inset-x-0 -bottom-1 border-b-[2px] border-dashed border-[#F59E0B] pointer-events-none"
                    aria-hidden="true"
                  />
                </span>
              </p>
            </div>

            {/* CTA Button */}
            <div>
              <motion.a
                whileHover={{ scale: 1.03, boxShadow: "0 20px 35px -5px rgba(18,76,227,0.45)" }}
                whileTap={{ scale: 0.97 }}
                href="#apply"
                className="inline-flex items-center gap-4 bg-[#124ce3] hover:bg-[#0d3eb8] text-white font-bold py-2 px-8 sm:px-10 rounded-full shadow-[0_12px_28px_rgba(18,76,227,0.35)] transition-all duration-300 group mt-1"
              >
                {/* White Circle with Blue Mic Icon */}
                <div className="w-9 h-9 rounded-full bg-white text-[#124ce3] flex items-center justify-center shrink-0 shadow-sm">
                  <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                    <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                  </svg>
                </div>
                <span className="text-sm sm:text-[15px] font-extrabold tracking-wider uppercase">
                  UNLOCK YOUR VOICE NOW
                </span>
                {/* Arrow Right Icon */}
                <svg 
                  className="w-5 h-5 text-white transition-transform duration-300 group-hover:translate-x-1" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.8" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </motion.a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default TheSkillSection;
