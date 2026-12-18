import React from 'react';
import { motion } from 'framer-motion';

const YourFirstStepSection = () => {
  return (
    <section className="bg-white relative overflow-hidden pt-2 sm:pt-4 pb-3 sm:pb-4 lg:pb-4">
      
      {/* Top-Right Decorative Blue Arc Line */}
      <div className="hidden md:block absolute top-0 right-12 sm:right-24 w-32 sm:w-48 h-20 pointer-events-none select-none z-30 opacity-70">
        <svg viewBox="0 0 160 80" fill="none" className="w-full h-full">
          <path
            d="M 10 0 C 40 40, 100 50, 160 20"
            stroke="#124ce3"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* ================= LEFT COLUMN: Headline & Value Proposition ================= */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center lg:pr-4 z-10"
          >
            {/* Headline Stack */}
            <div>
              {/* Line 1: LET'S TURN YOUR */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-black text-[#0f172a] tracking-tight leading-[1.05] uppercase">
                LET'S TURN YOUR
              </h2>

              {/* Line 2: Communication (Cursive Row with Yellow Highlighter & Sparks) */}
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 my-2">
                <div className="relative inline-block origin-bottom-left -rotate-[1deg]">
                  <span
                    className="relative z-10 text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#124ce3] tracking-wide"
                    style={{
                      fontFamily: "'Caveat', cursive",
                      background: 'linear-gradient(to top, rgba(254, 240, 138, 0.9) 0%, rgba(254, 240, 138, 0.9) 58%, transparent 58%)',
                      borderBottom: '2.5px dashed #F59E0B',
                      boxDecorationBreak: 'clone',
                      WebkitBoxDecorationBreak: 'clone',
                      paddingBottom: '2px',
                      paddingLeft: '6px',
                      paddingRight: '6px',
                    }}
                  >
                    Communication
                  </span>
                </div>

                {/* 3 Golden Sparks Doodle */}
                <div className="relative inline-block ml-1">
                  <div className="pointer-events-none select-none">
                    <svg width="26" height="22" viewBox="0 0 28 24" fill="none">
                      <path d="M14 2L14 8" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M4 8L9 11.5" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M24 8L19 11.5" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Line 3: INTO STRENGTH */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-black text-[#0f172a] tracking-tight leading-[1.05] uppercase">
                INTO STRENGTH
              </h2>
            </div>

            {/* Explanatory Body Text */}
            <p className="mt-5 sm:mt-6 text-slate-800 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl">
              Most People Spend Years Trying To Fix Their Communication Without Ever Understanding What Is Actually Holding Them Back.
            </p>

            {/* Bottom Punchline: ONE CONVERSATION CAN CHANGE EVERYTHING (Font made smaller & sleek as requested) */}
            <div className="mt-6 sm:mt-8 lg:mt-10">
              <h3 className="text-xl sm:text-2xl md:text-[26px] lg:text-[28px] font-extrabold text-[#124ce3] tracking-tight leading-[1.15] uppercase">
                ONE CONVERSATION <br />
                CAN CHANGE EVERYTHING
              </h3>
            </div>
          </motion.div>

          {/* ================= RIGHT COLUMN: Stage Speaker Photo with Organic Curve Mask ================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 xl:col-span-6 relative flex justify-center items-center mt-6 lg:mt-0"
          >
            <div className="relative w-full h-[360px] sm:h-[420px] md:h-[460px] lg:h-[490px] rounded-2xl lg:rounded-none overflow-hidden lg:overflow-visible">
              
              {/* Main Keynote Speaker Photo */}
              <img
                src="/assets/images/YOUR FIRST STEP.jpg"
                alt="Raviesha speaking on stage to a full audience"
                className="w-full h-full object-cover object-[center_20%] rounded-2xl lg:rounded-3xl shadow-lg lg:shadow-xl select-none"
              />

              {/* Organic Soft White Wave Mask Overlay on the Left (Desktop Only) */}
              <div className="hidden lg:block absolute inset-y-0 -left-1 w-24 xl:w-32 h-full pointer-events-none z-10">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="w-full h-full fill-white"
                >
                  <path d="M 0,0 L 70,0 C 30,30 0,55 0,55 C 0,55 35,80 75,100 L 0,100 Z" />
                </svg>
              </div>

              {/* Radar Blue / White Circle Dot near bottom-left of stage */}
              <div className="absolute bottom-14 sm:bottom-16 left-6 sm:left-10 lg:left-20 z-20 pointer-events-none">
                <div className="w-3.5 h-3.5 rounded-full bg-[#00D4FF] border-2 border-white shadow-md animate-pulse" />
              </div>

              {/* Bottom-Right Golden Dot Grid Matrix (4 cols x 7 rows, pure floating dots matching Image 2) */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-2 sm:bottom-3 right-2 sm:right-4 grid grid-cols-4 gap-2.5 sm:gap-3.5 z-20 pointer-events-none select-none"
              >
                {[...Array(28)].map((_, i) => (
                  <motion.span
                    key={i}
                    animate={{
                      scale: [0.85, 1.25, 0.85],
                      opacity: [0.4, 1, 0.4],
                    }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: (i % 7) * 0.15,
                    }}
                    className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FFB800] block"
                  />
                ))}
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

    </section>
  );
};

export default YourFirstStepSection;
