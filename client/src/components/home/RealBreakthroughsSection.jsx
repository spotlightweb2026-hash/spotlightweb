import React from 'react';
import { motion } from 'framer-motion';

const RealBreakthroughsSection = () => {
  return (
    <section className="pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-12 lg:pb-14 bg-white relative overflow-hidden">
      
      {/* ================= BACKGROUND ACCENTS ================= */}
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
        className="absolute top-6 sm:top-10 left-4 sm:left-10 grid grid-cols-8 gap-2.5 opacity-60 pointer-events-none select-none z-0"
      >
        {[...Array(32)].map((_, i) => (
          <motion.span 
            key={i} 
            animate={{ 
              scale: [0.85, 1.25, 0.85],
              opacity: [0.35, 0.9, 0.35]
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (i % 8) * 0.12 + Math.floor(i / 8) * 0.1
            }}
            className="w-1.5 h-1.5 rounded-full bg-[#124ce3]/50 block" 
          />
        ))}
      </motion.div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* ================= LEFT COLUMN: Headline & Story Intro ================= */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Giant Yellow Quotation Mark */}
            <div className="text-[#FFB800] font-serif font-black text-6xl sm:text-7xl md:text-8xl leading-none -mb-3 sm:-mb-5 select-none">
              “
            </div>

            {/* Bold Black Section Title */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black text-[#0f172a] tracking-tight leading-[1.08] uppercase mb-4 sm:mb-6">
              REAL PEOPLE. <br />
              REAL BREAKTHROUGHTS
            </h2>

            {/* Cursive Blue Subtitle */}
            <div 
              className="text-2xl sm:text-3xl md:text-[34px] font-bold text-[#124ce3] tracking-wide mb-6 sm:mb-8"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              <div className="relative inline-block">
                Real Breakthroughs
                {/* Yellow highlighter curve under 'Breakthroughs' */}
                <svg 
                  className="absolute -bottom-1 left-0 w-full h-3 overflow-visible pointer-events-none" 
                  viewBox="0 0 160 8" 
                  fill="none"
                >
                  <path 
                    d="M 2 5 C 45 2, 110 6, 158 4" 
                    stroke="#FFB800" 
                    strokeWidth="4" 
                    strokeLinecap="round" 
                  />
                </svg>
              </div>
              <div className="mt-1 sm:mt-1.5">
                Stories That We Found Familiar
              </div>
            </div>

            {/* Introductory Body Text */}
            <div className="text-slate-800 text-base sm:text-lg md:text-xl font-medium leading-relaxed max-w-lg">
              <p className="font-semibold text-slate-900">
                Because the person they were before?
              </p>
              <p className="mt-1 text-slate-700">
                That used to be you too.
              </p>
            </div>
          </motion.div>


          {/* ================= RIGHT COLUMN: Ravisha Cutout Graphic with Clean Generated Doodle PNGs ================= */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex justify-center lg:justify-end items-center mt-6 lg:mt-0"
          >
            {/* Relative Frame containing Ravisha and all Floating Doodle PNGs (compact size) */}
            <div className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[430px] flex justify-center">
              
              {/* 1. Main Hero Image (User's provided cutout of Ravisha with blue brush circle) */}
              <img 
                src="/assets/images/real-breakthroughs-hero.png" 
                alt="Raviesha Agarwal - Real People Real Breakthroughs" 
                className="w-full h-auto object-contain block relative z-10 select-none drop-shadow-md" 
              />

              {/* 2. Top-Left: Cute Speech Bubble with Golden Heart + Curved Dashed Arrow (no numbers) */}
              <motion.div 
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 sm:-top-5 left-3 sm:left-6 w-20 sm:w-24 md:w-26 z-20 pointer-events-none select-none"
              >
                <svg viewBox="0 0 110 105" fill="none" className="w-full h-auto drop-shadow-sm">
                  {/* Small golden accent rays above bubble */}
                  <line x1="48" y1="8" x2="45" y2="2" stroke="#FFB800" strokeWidth="3" strokeLinecap="round" />
                  <line x1="58" y1="7" x2="60" y2="1" stroke="#FFB800" strokeWidth="3" strokeLinecap="round" />
                  <line x1="67" y1="11" x2="73" y2="7" stroke="#FFB800" strokeWidth="3" strokeLinecap="round" />

                  {/* Cute Blue Speech Bubble */}
                  <path
                    d="M54 14C37.4 14 24 25.8 24 40.3C24 47.4 27.2 53.9 32.5 58.6L28 69L40.5 64.2C44.7 65.8 49.2 66.6 54 66.6C70.6 66.6 84 54.8 84 40.3C84 25.8 70.6 14 54 14Z"
                    fill="#124ce3"
                  />

                  {/* Cute Golden Heart inside Bubble */}
                  <path
                    d="M54 50.5C54 50.5 41.5 42.6 41.5 34.8C41.5 30.8 44.6 28 48.2 28C50.6 28 52.7 29.3 54 31.2C55.3 29.3 57.4 28 59.8 28C63.4 28 66.5 30.8 66.5 34.8C66.5 42.6 54 50.5 54 50.5Z"
                    fill="#FFB800"
                  />

                  {/* Curved Dashed Blue Arrow below bubble */}
                  <path
                    d="M12 96C26 84 36 86 38 77C39.5 70 29 70 30 78C31 85 45 84 54 73"
                    stroke="#124ce3"
                    strokeWidth="2.4"
                    strokeDasharray="4.5 4.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M49 74L55 71L54 78"
                    stroke="#124ce3"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>

              {/* 3. Top: Golden Sparks Rays above head PNG */}
              <motion.div 
                animate={{ opacity: [0.75, 1, 0.75], scale: [0.94, 1.08, 0.94] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-5 sm:-top-6 left-[45%] -translate-x-1/2 w-8 sm:w-9 z-20 pointer-events-none select-none"
              >
                <img 
                  src="/assets/images/icons/breakthrough-sparks-top.png" 
                  alt="Sparks doodle" 
                  className="w-full h-auto object-contain" 
                />
              </motion.div>

              {/* 4. Top-Right: Megaphone Doodle with sound sparks PNG */}
              <motion.div 
                animate={{ y: [0, -6, 0], rotate: [-2, 3, -2] }}
                transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                className="absolute top-1 sm:top-2 -right-1 sm:right-1 w-16 sm:w-20 md:w-22 z-20 pointer-events-none select-none"
              >
                <img 
                  src="/assets/images/icons/breakthrough-megaphone.png" 
                  alt="Megaphone doodle" 
                  className="w-full h-auto object-contain drop-shadow-sm" 
                />
              </motion.div>

              {/* 5. Right: Cute Hand-Drawn Golden Star & Sparkles */}
              <motion.div 
                animate={{ rotate: [-4, 6, -4], scale: [0.95, 1.06, 0.95] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                className="absolute top-24 sm:top-28 -right-1 sm:right-1 w-11 sm:w-13 z-20 pointer-events-none select-none"
              >
                <svg viewBox="0 0 56 56" fill="none" className="w-full h-auto drop-shadow-xs">
                  {/* Cute rounded 4-point sparkle star */}
                  <path
                    d="M28 8C29.5 19.5 34.5 24.5 46 26C34.5 27.5 29.5 32.5 28 44C26.5 32.5 21.5 27.5 10 26C21.5 24.5 26.5 19.5 28 8Z"
                    fill="#FFB800"
                    stroke="#FFB800"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  {/* Tiny accent sparkle & dot */}
                  <path
                    d="M44 10L45 14L49 15L45 16L44 20L43 16L39 15L43 14L44 10Z"
                    fill="#124ce3"
                  />
                  <circle cx="14" cy="40" r="2.5" fill="#124ce3" />
                </svg>
              </motion.div>

              {/* 6. Middle-Left: Cute Golden Crown / Spotlight Sparkle Badge */}
              <motion.div 
                animate={{ x: [0, -4, 0], y: [0, -4, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
                className="absolute top-[37%] -left-1 sm:-left-3 lg:-left-5 w-14 sm:w-16 md:w-[68px] z-20 pointer-events-none select-none"
              >
                <svg viewBox="0 0 68 68" fill="none" className="w-full h-auto drop-shadow-md">
                  <circle cx="34" cy="34" r="28" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
                  <circle cx="34" cy="34" r="23" fill="#EEF4FF" />
                  {/* Cute Crown Icon */}
                  <path
                    d="M21 41L19 27L27.5 33L34 23L40.5 33L49 27L47 41H21Z"
                    fill="#FFB800"
                    stroke="#124ce3"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <rect x="21" y="43" width="26" height="3.5" rx="1.75" fill="#124ce3" />
                  <circle cx="19" cy="25" r="2" fill="#124ce3" />
                  <circle cx="34" cy="21" r="2.3" fill="#FFB800" stroke="#124ce3" strokeWidth="1.4" />
                  <circle cx="49" cy="25" r="2" fill="#124ce3" />
                </svg>
              </motion.div>

              {/* 7. Bottom-Right: Cute Glowing Lightbulb Breakthrough Badge */}
              <motion.div 
                animate={{ y: [0, -5, 0], rotate: [-2, 3, -2] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="absolute bottom-4 sm:bottom-6 -right-1 sm:right-2 w-14 sm:w-16 md:w-[68px] z-20 pointer-events-none select-none"
              >
                <svg viewBox="0 0 68 68" fill="none" className="w-full h-auto drop-shadow-md">
                  <circle cx="34" cy="34" r="28" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
                  <circle cx="34" cy="34" r="23" fill="#EEF4FF" />
                  {/* Top & Side Golden Idea Rays */}
                  <line x1="34" y1="14" x2="34" y2="18" stroke="#FFB800" strokeWidth="2.4" strokeLinecap="round" />
                  <line x1="21" y1="19" x2="24" y2="22" stroke="#FFB800" strokeWidth="2.4" strokeLinecap="round" />
                  <line x1="47" y1="19" x2="44" y2="22" stroke="#FFB800" strokeWidth="2.4" strokeLinecap="round" />
                  {/* Cute Golden Lightbulb */}
                  <path
                    d="M27.5 36.5C24.8 34.4 23.5 31.3 24.1 27.9C24.9 23.5 28.9 20.5 33.4 20.5C38.6 20.5 42.8 24.7 42.8 29.9C42.8 32.6 41.6 35 39.6 36.7C38.4 37.7 37.6 39.2 37.6 40.8V41.5H29.4V40.8C29.4 39.1 28.7 37.5 27.5 36.5Z"
                    fill="#FFB800"
                    stroke="#124ce3"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Bulb Base */}
                  <rect x="29.5" y="43.5" width="8" height="2.6" rx="1.3" fill="#124ce3" />
                  <rect x="31" y="47.2" width="5" height="2.4" rx="1.2" fill="#124ce3" />
                  {/* Cute Shine Arc */}
                  <path d="M28.5 27C29 25 30.8 23.8 32.8 23.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </motion.div>

              {/* 8. Bottom-Left: Cute Sketchy Golden Heart Doodle */}
              <motion.div 
                animate={{ y: [0, -4, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="absolute bottom-4 sm:bottom-6 left-3 sm:left-6 w-11 sm:w-13 z-20 pointer-events-none select-none"
              >
                <svg viewBox="0 0 48 44" fill="none" className="w-full h-auto">
                  <path
                    d="M24 38C12 28 4 20 6 11C8 5 16 5 24 12C32 5 40 5 42 11C44 20 36 28 24 38Z"
                    stroke="#FFB800"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M19 17C20 13 24 13 27 17"
                    stroke="#FFB800"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="40" cy="30" r="2.2" fill="#124ce3" />
                </svg>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

    </section>
  );
};

export default RealBreakthroughsSection;
