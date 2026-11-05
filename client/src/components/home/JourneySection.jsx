import React from 'react';
import { motion } from 'framer-motion';
import { Mic2, Play, Building2, Gem, Sparkles } from 'lucide-react';

const JourneySection = () => {
  return (
    <section id="journey" className="pt-12 sm:pt-16 pb-6 sm:pb-8 bg-[#ffffff] relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header with Decorative Accents */}
        <div className="relative mb-10 sm:mb-5 text-center">
          
          {/* Top-Left Blue Dot Grid Matrix */}
          <motion.div 
            animate={{ 
              y: [-4, 4, -4],
              x: [-2, 2, -2]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute -top-4 left-2 sm:left-6 hidden md:grid grid-cols-6 gap-2.5 pointer-events-none opacity-50"
          >
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.span 
                key={i} 
                animate={{ 
                  scale: [0.85, 1.25, 0.85],
                  opacity: [0.35, 0.9, 0.35]
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (i % 6) * 0.12 + Math.floor(i / 6) * 0.1
                }}
                className="w-1.5 h-1.5 rounded-full bg-[#124ce3] block" 
              />
            ))}
          </motion.div>

          {/* Top-Right Decorative Dotted Swirl Line */}
          <motion.div 
            animate={{ 
              y: [3, -3, 3],
              rotate: [-2, 2, -2]
            }}
            transition={{ 
              duration: 4.5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute -top-6 right-2 sm:right-8 hidden md:block pointer-events-none"
          >
            <svg width="140" height="70" viewBox="0 0 140 70" fill="none">
              <path 
                d="M5 55 C 40 55, 60 10, 95 20 C 120 30, 115 5, 135 15" 
                stroke="#124ce3" 
                strokeWidth="2" 
                strokeDasharray="4 4" 
                strokeLinecap="round"
              />
              <circle cx="5" cy="55" r="3.5" fill="#124ce3" />
            </svg>
          </motion.div>

          {/* Headline: The Journey */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#111827] tracking-tight">
              The{' '}
              <span className="relative inline-block px-1">
                <span 
                  className="text-[#124ce3] font-bold inline-block origin-bottom-left -rotate-[2deg]"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  Journey
                </span>
                {/* Yellow Underline Curve */}
                <svg 
                  className="absolute -bottom-1.5 left-0 w-full h-3 overflow-visible pointer-events-none" 
                  viewBox="0 0 140 8" 
                  fill="none"
                >
                  <path 
                    d="M2 5C45 2 95 7 138 4" 
                    stroke="#FFB800" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                  />
                </svg>
              </span>
            </h2>

            {/* Subtitle */}
            <p className="mt-4 text-slate-700 text-base sm:text-lg font-medium max-w-2xl mx-auto">
              Every chapter shaped her <strong className="text-[#124ce3] font-extrabold">voice</strong>. Every phase shaped her <strong className="text-[#124ce3] font-extrabold">purpose</strong>.
            </p>
          </motion.div>
        </div>


        {/* 6 Cards Grid: 3 Columns x 2 Rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">

          {/* ================= CARD 01: The Silencing ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white rounded-[24px] border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.05)] overflow-hidden grid grid-cols-1 sm:grid-cols-2 group transition-shadow hover:shadow-[0_20px_40px_rgba(18,76,227,0.1)]"
          >
            {/* Left: Image */}
            <div className="relative min-h-[220px] sm:min-h-[280px] overflow-hidden">
              <img 
                src="/assets/images/journey-1.jpg" 
                alt="Phase 01 - The Silencing" 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Right: Content */}
            <div className="p-5 sm:p-6 flex flex-col justify-between bg-white">
              <div>
                <div className="inline-block pb-1 border-b-2 border-[#124ce3] mb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#124ce3]">
                    PHASE 01
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">
                  The{' '}
                  <span 
                    className="text-[#124ce3] font-bold inline-block text-2xl"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Silencing
                  </span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mt-2 font-normal">
                  A classroom moment taught her that silence felt safer than speaking.
                </p>
              </div>

              {/* Quote Box */}
              <div className="mt-4 bg-[#F2F6FE] rounded-xl p-3 flex items-start gap-2.5 border border-blue-50">
                <div className="w-5 h-5 rounded-full bg-[#124ce3] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"/>
                  </svg>
                </div>
                <p 
                  className="text-slate-800 text-xs italic font-medium leading-snug"
                  style={{ fontFamily: "'Caveat', cursive", fontSize: "14px" }}
                >
                  “Maybe not speaking is the best thing for me.”
                </p>
              </div>
            </div>
          </motion.div>


          {/* ================= CARD 02: The Voice Returns ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white rounded-[24px] border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.05)] overflow-hidden grid grid-cols-1 sm:grid-cols-2 relative group transition-shadow hover:shadow-[0_20px_40px_rgba(18,76,227,0.1)]"
          >
            {/* Top-Center Overlapping Floating Mic Badge */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 hidden sm:flex w-10 h-10 rounded-full bg-[#124ce3] text-white items-center justify-center shadow-lg border-2 border-white">
              <Mic2 size={18} />
            </div>

            {/* Left: Content */}
            <div className="p-5 sm:p-6 flex flex-col justify-between bg-white order-2 sm:order-1">
              <div>
                <div className="inline-block pb-1 border-b-2 border-[#124ce3] mb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#124ce3]">
                    PHASE 02
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">
                  The{' '}
                  <span 
                    className="text-[#124ce3] font-bold inline-block text-2xl"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Voice Returns
                  </span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mt-2 font-normal">
                  A nurturing environment helped her rediscover the voice she never lost.
                </p>
              </div>

              {/* Decorative Accent Line */}
              <div className="mt-4 w-10 h-1 bg-[#FFB800] rounded-full" />
            </div>

            {/* Right: Image */}
            <div className="relative min-h-[220px] sm:min-h-[280px] overflow-hidden order-1 sm:order-2">
              <img 
                src="/assets/images/journey-2.jpg" 
                alt="Phase 02 - The Voice Returns" 
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>


          {/* ================= CARD 03: The School Director ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white rounded-[24px] border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.05)] overflow-hidden grid grid-cols-1 sm:grid-cols-2 relative group transition-shadow hover:shadow-[0_20px_40px_rgba(18,76,227,0.1)]"
          >
            {/* Left: Content */}
            <div className="p-5 sm:p-6 flex flex-col justify-between bg-white order-2 sm:order-1">
              <div>
                <div className="inline-block pb-1 border-b-2 border-[#124ce3] mb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#124ce3]">
                    PHASE 03
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">
                  The{' '}
                  <span 
                    className="text-[#124ce3] font-bold inline-block text-2xl"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    School Director
                  </span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mt-2 font-normal">
                  Her voice evolved into leadership, guiding teams, students, and institutions.
                </p>
              </div>

              {/* Bottom Icon Badge */}
              <div className="mt-4 w-9 h-9 rounded-xl bg-[#124ce3] text-white flex items-center justify-center shadow-md">
                <Building2 size={18} />
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative min-h-[220px] sm:min-h-[280px] overflow-hidden order-1 sm:order-2">
              <img 
                src="/assets/images/The Journey/School director.jpg" 
                alt="Phase 03 - The School Director" 
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>


          {/* ================= CARD 04: The Diamond Business ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white rounded-[24px] border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.05)] overflow-hidden grid grid-cols-1 sm:grid-cols-2 relative group transition-shadow hover:shadow-[0_20px_40px_rgba(18,76,227,0.1)]"
          >
            {/* Left: Content */}
            <div className="p-5 sm:p-6 flex flex-col justify-between bg-white order-2 sm:order-1">
              <div>
                <div className="inline-block pb-1 border-b-2 border-[#124ce3] mb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#124ce3]">
                    PHASE 04
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">
                  The{' '}
                  <span 
                    className="text-[#124ce3] font-bold inline-block text-2xl"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Diamond Business
                  </span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mt-2 font-normal">
                  High-stakes negotiations taught her the art of conviction under pressure.
                </p>
              </div>

              {/* Diamond Icon Badge */}
              <div className="mt-4 w-9 h-9 rounded-xl bg-[#124ce3] text-white flex items-center justify-center shadow-md">
                <Gem size={18} />
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative min-h-[220px] sm:min-h-[280px] overflow-hidden order-1 sm:order-2">
              <img 
                src="/assets/images/journey-4.jpg" 
                alt="Phase 04 - The Diamond Business" 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>


          {/* ================= CARD 05: The Coach Is Born ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white rounded-[24px] border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.05)] overflow-hidden grid grid-cols-1 sm:grid-cols-2 relative group transition-shadow hover:shadow-[0_20px_40px_rgba(18,76,227,0.1)]"
          >
            {/* Left: Image */}
            <div className="relative min-h-[220px] sm:min-h-[280px] overflow-hidden">
              <img 
                src="/assets/images/The Journey/Coach is born.jpg" 
                alt="Phase 05 - The Coach Is Born" 
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Right: Content */}
            <div className="p-4 sm:p-5 flex flex-col justify-between bg-white relative">
              <div>
                <div className="inline-block pb-1 border-b-2 border-[#FFB800] mb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#124ce3]">
                    PHASE 05
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">
                  The{' '}
                  <span 
                    className="text-[#124ce3] font-bold inline-block text-2xl"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Coach Is Born
                  </span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mt-2 font-normal">
                  Her experiences became a framework to help others communicate with impact.
                </p>
              </div>

              {/* Bottom: Methodology Created Yellow Pill Badge */}
              <div className="mt-4 flex items-center justify-between gap-1">
                <div className="inline-flex items-center gap-1.5 bg-[#FFDE59] text-slate-950 font-bold px-3 py-1.5 rounded-full shadow-xs whitespace-nowrap shrink-0">
                  <Sparkles size={13} className="text-slate-950 shrink-0" />
                  <span 
                    className="font-bold text-slate-950 whitespace-nowrap text-[15px] sm:text-base leading-none"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Methodology Created
                  </span>
                </div>

                {/* Decorative Tiny Blue Spark */}
                <span className="text-[#124ce3] text-xs font-bold select-none shrink-0 pr-1">
                  ✦
                </span>
              </div>
            </div>
          </motion.div>


          {/* ================= CARD 06: The Stage (Dark Card with TEDx) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-[#050A18] rounded-[24px] border border-slate-800 shadow-[0_15px_40px_rgba(0,0,0,0.3)] overflow-hidden grid grid-cols-1 sm:grid-cols-2 relative group text-white"
          >
            {/* Left: Content */}
            <div className="p-4 sm:p-5 flex flex-col justify-between order-2 sm:order-1 z-10 bg-[#050A18]/90 sm:bg-transparent">
              <div>
                <div className="inline-block pb-1 border-b-2 border-[#124ce3] mb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
                    PHASE 06
                  </span>
                </div>
                <h3 className="text-xl font-black text-white leading-tight">
                  The{' '}
                  <span 
                    className="text-sky-400 font-bold inline-block text-2xl"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Stage
                  </span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-[13px] leading-relaxed mt-2 font-normal">
                  The girl who once stayed silent now empowers leaders worldwide.
                </p>
              </div>

              {/* Bottom: Watch The Journey Pill Button (Strictly 1 line) */}
              <div className="mt-5">
                <a
                  href="#tedx"
                  className="inline-flex items-center gap-2 bg-[#124ce3] hover:bg-[#0d3eb8] text-white text-[11px] sm:text-xs font-extrabold px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full shadow-md transition-all group-hover:scale-105 whitespace-nowrap shrink-0"
                >
                  <div className="w-4 h-4 rounded-full bg-white text-[#124ce3] flex items-center justify-center shrink-0">
                    <Play size={8} fill="currentColor" />
                  </div>
                  <span className="tracking-wider uppercase whitespace-nowrap">WATCH THE JOURNEY</span>
                  <span className="text-sm ml-0.5 shrink-0">→</span>
                </a>
              </div>
            </div>

            {/* Right: TEDx Image with Yellow Handwriting Callout */}
            <div className="relative min-h-[220px] sm:min-h-[280px] overflow-hidden order-1 sm:order-2">
              <img 
                src="/assets/images/The Journey/The stage.jpg" 
                alt="Phase 06 - The Stage TEDx" 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              {/* Dark Gradient Overlay for clean text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#050A18] via-transparent to-transparent opacity-60 pointer-events-none" />

              {/* Yellow Handwritten Callout: ↖ TEDx Speaker */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 pointer-events-none">
                <span 
                  className="text-[#FFB800] text-lg sm:text-xl font-bold flex items-center gap-1 drop-shadow-md"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  <span className="text-base">↙</span> TEDx Speaker
                </span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default JourneySection;
