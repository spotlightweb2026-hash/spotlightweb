import React from 'react';
import { motion } from 'framer-motion';

const HowIShowUpSection = () => {
  const cards = [
    {
      id: 'practical',
      title: 'Practical',
      icon: '/assets/images/practical-icon.png',
      image: '/assets/images/Show Up/Practical.png',
      description: 'No textbook theory. No fluff. Just real frameworks you can use the moment you walk out of the room.',
      doodleType: 'arrow'
    },
    {
      id: 'passionate',
      title: 'Passionate',
      icon: '/assets/images/passionate-icon.png',
      image: '/assets/images/Show Up/Passionate.png',
      description: 'I bring energy, warmth, and a whole lot of heart into every session because learning should feel exciting, not exhausting.',
      doodleType: 'heart'
    },
    {
      id: 'proven',
      title: 'Proven',
      icon: '/assets/images/proven-icon.png',
      image: '/assets/images/Show Up/Proven.png',
      description: "It works. I've helped professionals, entrepreneurs, and everyday people across India step into their most confident, compelling selves.",
      doodleType: 'arrow'
    }
  ];

  return (
    <section className="pt-5 sm:pt-5 lg:pt-6 pb-16 sm:pb-20 lg:pb-24 bg-white relative overflow-hidden">
      
      {/* ================= BACKGROUND DECORATIVE ELEMENTS ================= */}
      {/* Mobile-only Dot Matrix (keeps dots visible without the swirl cutting the heading) */}
      <div className="md:hidden absolute top-2 left-4 pointer-events-none z-0">
        <svg
          width="140"
          height="24"
          viewBox="0 0 140 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[130px] h-auto select-none"
          aria-hidden="true"
        >
          <g opacity="0.35" fill="#124ce3">
            <circle cx="10" cy="8" r="1.8" />
            <circle cx="22" cy="8" r="1.8" />
            <circle cx="34" cy="8" r="1.8" />
            <circle cx="46" cy="8" r="1.8" />
            <circle cx="58" cy="8" r="1.8" />
            <circle cx="70" cy="8" r="1.8" />
            <circle cx="82" cy="8" r="1.8" />
            <circle cx="10" cy="18" r="1.8" />
            <circle cx="22" cy="18" r="1.8" />
            <circle cx="34" cy="18" r="1.8" />
            <circle cx="46" cy="18" r="1.8" />
            <circle cx="58" cy="18" r="1.8" />
            <circle cx="70" cy="18" r="1.8" />
            <circle cx="82" cy="18" r="1.8" />
          </g>
        </svg>
      </div>

      {/* Top-Left Smooth Blue Swirl Loop with Dot Matrix (matching reference Image 2) */}
      <div className="hidden md:block absolute top-2 left-4 sm:left-8 lg:left-14 pointer-events-none z-0">
        <img 
          src="/assets/images/swirl-loop.svg" 
          alt="" 
          className="w-[130px] sm:w-[150px] h-auto select-none" 
        />
      </div>

      {/* Top-Right Dotted Blue Loop Arrow (matching reference Image 3) */}
      <div className="hidden md:block absolute top-2 right-4 sm:right-8 lg:right-14 pointer-events-none z-0">
        <img 
          src="/assets/images/dotted-loop-arrow.svg" 
          alt="" 
          className="w-[120px] sm:w-[140px] h-auto select-none" 
        />
      </div>


      {/* ================= MAIN CONTAINER ================= */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= SECTION HEADER ================= */}
        <div className="text-center mb-12 sm:mb-16 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="inline-block relative"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] tracking-tight">
              How I{' '}
              <span className="relative inline-block text-[#124ce3] ml-1">
                <span 
                  className="font-bold text-4xl sm:text-5xl md:text-6xl tracking-wide inline-block"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  Show Up
                </span>
                {/* Yellow Hand-Drawn Underline */}
                <svg 
                  className="absolute -bottom-2 left-0 w-full h-3 overflow-visible pointer-events-none" 
                  viewBox="0 0 140 8" 
                  fill="none"
                >
                  <path 
                    d="M2 5C45 2, 95 6, 138 4" 
                    stroke="#FFB800" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                  />
                </svg>
              </span>
            </h2>

            {/* 3 Radiating Yellow Sparks (Top-Right of Header) matching Vision Quote section style */}
            <div className="absolute -top-6 -right-11 sm:-right-13 pointer-events-none">
              <svg width="48" height="54" viewBox="0 0 60 70" fill="none">
                {/* Top spark: steep diagonal ~65 deg */}
                <line x1="18" y1="35" x2="28" y2="12" stroke="#FFB800" strokeWidth="7" strokeLinecap="round" />
                {/* Middle spark: medium diagonal ~25 deg */}
                <line x1="26" y1="46" x2="49" y2="36" stroke="#FFB800" strokeWidth="7" strokeLinecap="round" />
                {/* Bottom spark: horizontal */}
                <line x1="30" y1="58" x2="49" y2="58" stroke="#FFB800" strokeWidth="6.5" strokeLinecap="round" />
              </svg>
            </div>
          </motion.div>
        </div>


        {/* ================= 3 CARDS GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-5 sm:p-5 lg:p-6 shadow-[0_10px_32px_rgba(0,0,0,0.06)] border border-slate-100 hover:border-[#124ce3]/25 hover:shadow-[0_20px_40px_rgba(18,76,227,0.12)] transition-all duration-300 relative overflow-hidden flex flex-row items-stretch justify-between min-h-[320px] sm:min-h-[340px] group gap-3.5 sm:gap-4"
            >
              
              {/* Content Area (Left Side) */}
              <div className="flex-1 flex flex-col justify-between h-full z-10 relative pr-1">
                <div>
                  {/* Circular Icon with Subtle Floating Animation */}
                  <motion.div
                    animate={{ y: [-2, 2, -2] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.4 }}
                    className="w-12 h-12 sm:w-14 sm:h-14 mb-3 relative drop-shadow-[0_6px_16px_rgba(18,76,227,0.2)]"
                  >
                    <img 
                      src={card.icon} 
                      alt={card.title} 
                      className="w-full h-full object-contain select-none"
                    />
                  </motion.div>

                  {/* Title in Caveat cursive with Yellow Highlighter & Dashed Underline */}
                  <div className="relative inline-block mb-2 origin-bottom-left -rotate-[1deg]">
                    {/* Pastel Yellow Highlighter Strip */}
                    <span 
                      className="absolute inset-x-0 bottom-[18%] h-[52%] bg-[#FEF08A]/90 -z-0 rounded-xs pointer-events-none"
                      aria-hidden="true"
                    />

                    <h3 
                      className="relative z-10 text-[#124ce3] font-black text-2xl sm:text-[1.75rem] tracking-wide px-1"
                      style={{ fontFamily: "'Caveat', cursive" }}
                    >
                      {card.title}
                    </h3>

                    {/* Amber Yellow Dashed Underline */}
                    <span 
                      className="absolute inset-x-0 -bottom-0.5 border-b-[2.5px] border-dashed border-[#F59E0B] pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Solid Blue Bullet Point */}
                  <div className="w-2 h-2 rounded-full bg-[#124ce3] mt-1.5 mb-2" />

                  {/* Description Paragraph - Bolder & Clear */}
                  <p className="text-slate-800 text-xs sm:text-[13px] leading-snug font-semibold">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Doodle Accent */}
                <div className="mt-3">
                  {card.doodleType === 'heart' ? (
                    /* Yellow Sketchy Heart Doodle */
                    <svg width="36" height="32" viewBox="0 0 42 38" fill="none">
                      <path 
                        d="M21 34 C 10 24, 2 16, 4 8 C 6 2, 14 2, 21 9 C 28 2, 36 2, 38 8 C 40 16, 32 24, 21 34 Z" 
                        stroke="#FFB800" 
                        strokeWidth="2.2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                      />
                      <path 
                        d="M17 14 C 18 10, 22 10, 25 14" 
                        stroke="#FFB800" 
                        strokeWidth="1.8" 
                        strokeLinecap="round" 
                      />
                    </svg>
                  ) : (
                    /* Yellow Hand-Drawn Arrow Doodle */
                    <svg width="40" height="26" viewBox="0 0 48 32" fill="none">
                      <path 
                        d="M6 10 C 14 24, 28 28, 42 22" 
                        stroke="#FFB800" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                      />
                      <path 
                        d="M34 16 L 43 22 L 36 28" 
                        stroke="#FFB800" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                      />
                    </svg>
                  )}
                </div>
              </div>

              {/* Right Side: Clean Premium Framed Photo Card */}
              <div className="w-[43%] sm:w-[42%] flex-shrink-0 self-stretch relative z-10 flex items-center">
                <div className="w-full h-full min-h-[220px] rounded-2xl overflow-hidden shadow-md shadow-slate-200/70 border border-slate-100 bg-slate-50 relative group-hover:shadow-lg transition-all duration-300">
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover object-top select-none transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowIShowUpSection;
