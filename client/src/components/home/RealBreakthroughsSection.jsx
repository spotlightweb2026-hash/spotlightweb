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

              {/* 2. Top-Left: Blue Quote Bubble Badge + Curved Dashed Arrow PNG */}
              <motion.div 
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 sm:-top-5 left-3 sm:left-6 w-20 sm:w-24 md:w-26 z-20 pointer-events-none select-none"
              >
                <img 
                  src="/assets/images/icons/breakthrough-quote.png" 
                  alt="Quote doodle" 
                  className="w-full h-auto object-contain drop-shadow-sm" 
                />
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

              {/* 5. Right: Golden Wave Squiggle under megaphone PNG */}
              <motion.div 
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                className="absolute top-24 sm:top-28 -right-2 sm:right-0 w-12 sm:w-14 z-20 pointer-events-none select-none"
              >
                <img 
                  src="/assets/images/icons/breakthrough-wave-right.png" 
                  alt="Wave doodle" 
                  className="w-full h-auto object-contain" 
                />
              </motion.div>

              {/* 6. Middle-Left: "Speak Boldly. Live Fully." Handwritten Note PNG */}
              <motion.div 
                animate={{ x: [0, -5, 0], y: [0, -3, 0] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="absolute top-[38%] -left-6 sm:-left-9 lg:-left-11 w-28 sm:w-32 md:w-36 z-20 pointer-events-none select-none"
              >
                <img 
                  src="/assets/images/icons/breakthrough-speak-boldly.png" 
                  alt="Speak Boldly. Live Fully." 
                  className="w-full h-auto object-contain drop-shadow-md" 
                />
              </motion.div>

              {/* 7. Bottom-Right: Hand-drawn Vintage Microphone on Stand PNG */}
              <motion.div 
                animate={{ y: [0, -5, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="absolute bottom-4 sm:bottom-6 -right-2 sm:right-1 w-16 sm:w-20 md:w-22 z-20 pointer-events-none select-none"
              >
                <img 
                  src="/assets/images/icons/breakthrough-mic-stand.png" 
                  alt="Microphone stand doodle" 
                  className="w-full h-auto object-contain drop-shadow-sm" 
                />
              </motion.div>

              {/* 8. Bottom-Left: Golden Wave Squiggle PNG */}
              <motion.div 
                animate={{ x: [0, -4, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="absolute bottom-4 sm:bottom-6 left-3 sm:left-6 w-12 sm:w-14 z-20 pointer-events-none select-none"
              >
                <img 
                  src="/assets/images/icons/breakthrough-wave-left.png" 
                  alt="Wave doodle" 
                  className="w-full h-auto object-contain" 
                />
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

    </section>
  );
};

export default RealBreakthroughsSection;
