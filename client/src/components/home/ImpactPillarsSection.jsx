import React from 'react';
import { motion } from 'framer-motion';

const ImpactPillarsSection = () => {
  const cards = [
    {
      badge: "YOUR",
      title: "CAREER",
      description: "Speak up in meetings, crack interviews with ease, earn the promotion you've worked for, negotiate your worth, and own every stage you step on.",
      iconImg: "/assets/images/career-icon.png?v=2"
    },
    {
      badge: "YOUR",
      title: "BUSINESS",
      description: "Turn prospects into loyal clients, pitch your vision with conviction, grow your brand, inspire your team, and close deals that matter.",
      iconImg: "/assets/images/business-icon.png?v=2"
    },
    {
      badge: "YOUR",
      title: "RELATIONSHIPS",
      description: "Show up fully for your partner, raise confident children, deepen friendships, and become the person every room feels better for having.",
      iconImg: "/assets/images/relationships-icon.png?v=2"
    }
  ];

  return (
    <section className="pt-4 sm:pt-6 pb-16 sm:pb-20 bg-white relative overflow-hidden">
      
      {/* ================= FLOATING DOT GRIDS (LEFT & RIGHT) ================= */}
      {/* Left Floating Dot Grid */}
      <motion.div 
        animate={{ 
          y: [-14, 14, -14], 
          x: [-5, 7, -5],
          rotate: [-1, 2, -1]
        }}
        transition={{ 
          duration: 5.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute left-2 sm:left-6 lg:left-10 top-1/2 -translate-y-1/2 hidden md:grid grid-cols-4 gap-3 pointer-events-none z-0 opacity-40"
      >
        {Array.from({ length: 28 }).map((_, i) => (
          <motion.span 
            key={i} 
            animate={{
              scale: [0.85, 1.25, 0.85],
              opacity: [0.35, 1, 0.35]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (i % 4) * 0.15 + Math.floor(i / 4) * 0.1
            }}
            className="w-1.5 h-1.5 rounded-full bg-[#124ce3] block" 
          />
        ))}
      </motion.div>

      {/* Right Floating Dot Grid */}
      <motion.div 
        animate={{ 
          y: [14, -14, 14], 
          x: [7, -5, 7],
          rotate: [2, -1, 2]
        }}
        transition={{ 
          duration: 6.5, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 0.5
        }}
        className="absolute right-2 sm:right-6 lg:right-10 top-1/2 -translate-y-1/2 hidden md:grid grid-cols-4 gap-3 pointer-events-none z-0 opacity-40"
      >
        {Array.from({ length: 28 }).map((_, i) => (
          <motion.span 
            key={i} 
            animate={{
              scale: [0.85, 1.25, 0.85],
              opacity: [0.35, 1, 0.35]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (i % 4) * 0.15 + Math.floor(i / 4) * 0.1 + 0.3
            }}
            className="w-1.5 h-1.5 rounded-full bg-[#124ce3] block" 
          />
        ))}
      </motion.div>


      {/* ================= MAIN CONTAINER: 3 CARDS ================= */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
          
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="bg-white rounded-[28px] sm:rounded-[32px] p-7 sm:p-8 lg:p-9 border border-slate-100 shadow-[0_12px_35px_rgba(0,0,0,0.06)] hover:shadow-[0_22px_45px_rgba(18,76,227,0.12)] transition-all duration-300 flex flex-col justify-between"
            >
              
              {/* Card Header: Generated Circular Icon + Title */}
              <div className="flex items-center gap-4 sm:gap-5">
                {/* Generated Custom Icon Badge */}
                <img 
                  src={card.iconImg} 
                  alt={card.title} 
                  className="w-15 h-15 sm:w-16 sm:h-16 rounded-full shrink-0 shadow-[0_8px_20px_rgba(18,76,227,0.25)] object-cover" 
                />

                {/* Badge & Title */}
                <div>
                  <span className="block text-[#124ce3] font-extrabold tracking-wider text-xs sm:text-[13px] uppercase">
                    {card.badge}
                  </span>
                  <div className="relative inline-block mt-0.5">
                    <h3 className="text-2xl sm:text-[1.75rem] font-black text-[#111827] tracking-tight leading-none">
                      {card.title}
                    </h3>
                    {/* Subtle Yellow Underline Curve (angled upward left-to-right) */}
                    <svg className="absolute -bottom-2.5 left-0 w-full h-2 overflow-visible pointer-events-none" viewBox="0 0 100 6" fill="none">
                      <path d="M0 5.5 C 35 4, 70 2, 100 0.5" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Card Body: Dashed Yellow Arrow + Description */}
              <div className="mt-6 sm:mt-7 flex items-start gap-3 sm:gap-3.5">
                {/* Yellow Dashed Upward-Curving Arrow */}
                <svg 
                  width="22" 
                  height="64" 
                  viewBox="0 0 22 64" 
                  fill="none" 
                  className="shrink-0 mt-0.5 overflow-visible pointer-events-none"
                >
                  <path 
                    d="M6 62 C -1 44, -1 18, 14 5" 
                    stroke="#FFB800" 
                    strokeWidth="2" 
                    strokeDasharray="4 3" 
                    strokeLinecap="round" 
                  />
                  <polyline 
                    points="7 4 15 5 13 13" 
                    stroke="#FFB800" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />
                </svg>

                {/* Description Text */}
                <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>

            </motion.div>
          ))}

        </div>
      </div>

    </section>
  );
};

export default ImpactPillarsSection;
