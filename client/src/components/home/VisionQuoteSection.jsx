import React from 'react';
import { motion } from 'framer-motion';

const VisionQuoteSection = () => {
  return (
    <section className="pt-8 sm:pt-10 lg:pt-10 pb-12 sm:pb-16 lg:pb-20 bg-white relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* ================= LEFT COLUMN: The Vision Statement ================= */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <div className="relative pl-7 sm:pl-9 lg:pl-10">
              {/* Opening Royal Blue Quotation Mark hanging to the left */}
              <span className="absolute left-0 top-0 text-[#124ce3] font-bold text-3xl sm:text-4xl lg:text-[3.25rem] font-serif leading-none select-none">
                “
              </span>

              {/* Main Headline Quote - ALL lines aligned with 'Because' */}
              <blockquote className="text-2xl sm:text-3xl md:text-[2.5rem] lg:text-[2.85rem] font-medium text-[#111827] leading-[1.24] tracking-tight">
                <span className="block">Because every person</span>
                <span className="block">who has something</span>
                <span className="block">worth saying deserves</span>
                <span className="block">
                  a room that{' '}
                  <span className="text-[#124ce3] font-bold">finally</span>
                </span>
                <div className="flex items-center gap-4 sm:gap-6 flex-wrap mt-1">
                  <span className="text-[#124ce3] font-bold relative inline-block">
                    hears them.
                    {/* Yellow Underline Curve */}
                    <svg 
                      className="absolute -bottom-2 left-0 w-full h-3 overflow-visible pointer-events-none" 
                      viewBox="0 0 180 8" 
                      fill="none"
                    >
                      <path 
                        d="M2 5C60 2, 120 7, 178 4" 
                        stroke="#FFB800" 
                        strokeWidth="3.5" 
                        strokeLinecap="round" 
                      />
                    </svg>
                  </span>

                  {/* Closing Blue Quote Mark */}
                  <span className="text-[#124ce3] font-serif text-3xl sm:text-4xl lg:text-[3.25rem] font-bold inline-block align-baseline leading-none">
                    ”
                  </span>
                </div>
              </blockquote>

              {/* Author Attribution / Signature */}
              <div className="mt-8 sm:mt-10 flex items-center gap-3">
                <div className="w-5 h-1.5 bg-[#FFB800] rounded-full" />
                <div className="relative inline-block">
                  <span 
                    className="text-[#124ce3] font-bold text-2xl sm:text-3xl block"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Raviesha Agarwal
                  </span>
                  {/* Yellow Signature Underline */}
                  <svg 
                    className="absolute -bottom-1 left-0 w-full h-2 overflow-visible pointer-events-none" 
                    viewBox="0 0 140 6" 
                    fill="none"
                  >
                    <path 
                      d="M2 3C40 1, 95 5, 138 3" 
                      stroke="#FFB800" 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                    />
                  </svg>
                </div>
              </div>

              {/* Bottom-Left Subtle Floating Dot Grid Accent */}
              <motion.div 
                animate={{ y: [-3, 3, -3], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="mt-10 sm:mt-14 grid grid-cols-7 gap-2.5 w-fit pointer-events-none"
              >
                {Array.from({ length: 21 }).map((_, i) => (
                  <motion.span
                    key={i}
                    animate={{
                      scale: [0.85, 1.25, 0.85],
                      opacity: [0.4, 1, 0.4],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: (i % 7) * 0.15,
                    }}
                    className="w-1.5 h-1.5 rounded-full bg-[#124ce3] block"
                  />
                ))}
              </motion.div>
            </div>

          </motion.div>


          {/* ================= RIGHT COLUMN: Full Cutout Portrait (Uncut) + Geometric Backdrop ================= */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end items-center"
          >
            <div className="relative w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[530px] flex justify-center lg:justify-end items-end">
              
              {/* Soft Light Gray Circular Disc Backdrop (centered behind torso and head) */}
              <div className="absolute right-6 sm:right-10 top-1/2 -translate-y-[52%] w-[330px] h-[330px] sm:w-[410px] sm:h-[410px] lg:w-[440px] lg:h-[440px] rounded-full bg-slate-100/90 pointer-events-none z-0" />

              {/* Bold Royal Blue Solid Circle Backdrop (behind right shoulder & arm) */}
              <div className="absolute right-0 sm:right-2 top-1/2 -translate-y-[48%] w-[210px] h-[210px] sm:w-[260px] sm:h-[260px] lg:w-[290px] lg:h-[290px] rounded-full bg-[#124ce3] pointer-events-none z-0 shadow-[0_15px_35px_rgba(18,76,227,0.3)]" />

              {/* Decorative Hand-Drawn Yellow Sparks (Top-Right) matching reference Image 2 */}
              <div className="absolute top-2 right-4 sm:top-3 sm:right-6 z-20 pointer-events-none">
                <svg width="56" height="66" viewBox="0 0 60 70" fill="none">
                  {/* Top spark: steep diagonal ~65 deg */}
                  <line x1="18" y1="35" x2="28" y2="12" stroke="#FFB800" strokeWidth="7" strokeLinecap="round" />
                  {/* Middle spark: medium diagonal ~25 deg */}
                  <line x1="26" y1="46" x2="49" y2="36" stroke="#FFB800" strokeWidth="7" strokeLinecap="round" />
                  {/* Bottom spark: horizontal */}
                  <line x1="30" y1="58" x2="49" y2="58" stroke="#FFB800" strokeWidth="6.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Full Uncut Ravisha Image with stool, sandals, blazer, coffee cup (home-intro-full.png) */}
              <div className="relative z-10 flex justify-center lg:justify-end items-end w-full">
                <img 
                  src="/assets/images/home-intro-full.png" 
                  alt="Raviesha Agarwal - Executive Coach & Speaker" 
                  className="w-full h-auto max-h-[500px] sm:max-h-[540px] lg:max-h-[580px] object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.14)] block"
                />
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default VisionQuoteSection;
