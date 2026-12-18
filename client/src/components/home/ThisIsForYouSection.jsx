import React from 'react';
import { motion } from 'framer-motion';

const MeetingIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#003de6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <circle cx="12" cy="7" r="3.2" />
    <path d="M7.2 21v-2a4 4 0 0 1 4-4h1.6a4 4 0 0 1 4 4v2" />
    <circle cx="5" cy="9.5" r="2.2" />
    <path d="M2 21v-1.5a3 3 0 0 1 3-3h.8" />
    <circle cx="19" cy="9.5" r="2.2" />
    <path d="M22 21v-1.5a3 3 0 0 0-3-3h-.8" />
  </svg>
);

const ThoughtIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#003de6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M6.5 16a3.5 3.5 0 0 1-.5-7 4 4 0 0 1 7.8-1.5A3.8 3.8 0 0 1 18 11.5a3.5 3.5 0 0 1-1.5 6.5H6.5z" />
    <circle cx="8" cy="19.2" r="1.3" />
    <circle cx="5.6" cy="21.2" r="0.9" />
  </svg>
);

const MedalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#003de6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <circle cx="12" cy="9" r="6" />
    <circle cx="12" cy="9" r="3.6" />
    <path d="m8.2 14.5-2.2 6.5 4-2 2 1" />
    <path d="m15.8 14.5 2.2 6.5-4-2-2 1" />
  </svg>
);

const MuteIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#003de6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="22" y1="9" x2="16" y2="15" />
    <line x1="16" y1="9" x2="22" y2="15" />
  </svg>
);

const PromotedIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#003de6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <rect x="3.5" y="16" width="3.2" height="5" rx="0.6" />
    <rect x="10" y="12" width="3.2" height="9" rx="0.6" />
    <rect x="16.5" y="8" width="3.2" height="13" rx="0.6" />
    <polyline points="2.5 13 8.5 7.5 12.5 10.5 21 3.5" />
    <polyline points="16.5 3.5 21 3.5 21 8" />
  </svg>
);

const BrainIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#003de6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M9.5 4a3.5 3.5 0 0 0-3.5 3.5c0 .3.05.6.14.88A3.5 3.5 0 0 0 4 12a3.5 3.5 0 0 0 1.5 2.87 3.5 3.5 0 0 0 4 4.13c.4 0 .78-.07 1.14-.2A3 3 0 0 0 12 20c.46 0 .9-.1 1.3-.28.36.13.74.2 1.14.2a3.5 3.5 0 0 0 4-4.13A3.5 3.5 0 0 0 20 12a3.5 3.5 0 0 0-2.14-3.62A3.5 3.5 0 0 0 14.5 4" />
    <path d="M12 5v14" />
    <path d="M8 9a2 2 0 0 0 2 2" />
    <path d="M16 13a2 2 0 0 1-2 2" />
    <circle cx="16.5" cy="7.5" r="3.2" fill="white" stroke="#003de6" strokeWidth="1.6" />
    <path d="M15.5 6.5a1 1 0 0 1 1.8.6c0 .6-.8.8-.8 1.4" strokeWidth="1.4" />
    <circle cx="16.5" cy="9.6" r="0.4" fill="#003de6" />
  </svg>
);

const RepeatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#003de6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M21 12a9 9 0 0 0-15.5-6.36L3 8" />
    <polyline points="3 3 3 8 8 8" />
    <path d="M3 12a9 9 0 0 0 15.5 6.36L21 16" />
    <polyline points="21 21 21 16 16 16" />
  </svg>
);

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#003de6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <circle cx="8.5" cy="11.5" r="1.1" fill="#003de6" />
    <circle cx="12" cy="11.5" r="1.1" fill="#003de6" />
    <circle cx="15.5" cy="11.5" r="1.1" fill="#003de6" />
  </svg>
);

const ChairIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#003de6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <circle cx="11.5" cy="4.5" r="2.2" />
    <path d="M11.5 7.5v6.5h5.5v6.5" />
    <path d="M11.5 10.5h3.5v2" />
    <path d="M7 8.5 8.5 15.5h7" />
    <path d="m8.5 15.5-1.5 5" />
    <path d="m14 15.5-1.5 5" />
  </svg>
);

const BookIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#003de6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const ThisIsForYouSection = () => {
  const points = [
    {
      id: 1,
      icon: '/assets/images/icons/meeting.png',
      renderIcon: () => <MeetingIcon />,
      text: 'You sit in meetings knowing the answer but someone else says it first.'
    },
    {
      id: 2,
      icon: '/assets/images/icons/thought.png',
      renderIcon: () => <ThoughtIcon />,
      text: 'You walk out of a room thinking “I should have said that.”'
    },
    {
      id: 3,
      icon: '/assets/images/icons/medal.png',
      renderIcon: () => <MedalIcon />,
      text: 'You have done the work but the credit goes to someone else.'
    },
    {
      id: 4,
      icon: '/assets/images/icons/mute.png',
      renderIcon: () => <MuteIcon />,
      text: 'You speak but people don’t listen.'
    },
    {
      id: 5,
      icon: '/assets/images/icons/promoted.png',
      renderIcon: () => <PromotedIcon />,
      text: 'You have more experience than the person who just got promoted.'
    },
    {
      id: 6,
      icon: '/assets/images/icons/brain.png',
      renderIcon: () => <BrainIcon />,
      text: 'You prepare everything but the moment it’s impromptu, you go blank.'
    },
    {
      id: 7,
      icon: '/assets/images/icons/repeat.png',
      renderIcon: () => <RepeatIcon />,
      text: 'You repeat yourself because you feel like nobody is getting your point.'
    },
    {
      id: 8,
      icon: '/assets/images/icons/chat.png',
      renderIcon: () => <ChatIcon />,
      text: 'You know exactly what you want to say, it just never comes out right.'
    },
    {
      id: 9,
      icon: '/assets/images/icons/chair.png',
      renderIcon: () => <ChairIcon />,
      text: 'You have sat in the back seat long enough watching others take your spotlight.'
    },
    {
      id: 10,
      icon: '/assets/images/icons/book.png',
      renderIcon: () => <BookIcon />,
      text: 'You have tried books. You have watched YouTube. Nothing has stuck.'
    }
  ];

  return (
    <section className="pt-4 sm:pt-6 lg:pt-5 pb-12 sm:pb-16 lg:pb-20 bg-white relative overflow-hidden">
      
      {/* ================= BACKGROUND ACCENTS ================= */}
      {/* Top-Left Flight Path / Shooting Star Curve */}
      <div className="absolute top-2 left-6 sm:left-14 pointer-events-none z-0">
        <svg width="100" height="90" viewBox="0 0 100 90" fill="none">
          <path 
            d="M 6 85 C 28 55, 34 38, 70 20" 
            stroke="#124ce3" 
            strokeWidth="2.2" 
            strokeDasharray="4 4" 
            strokeLinecap="round" 
          />
          {/* Star / Arrow Tip */}
          <polygon points="72,14 78,22 84,18 78,28 72,14" fill="#124ce3" />
        </svg>
      </div>

      {/* Top-Right Yellow Squiggle Wave */}
      <div className="absolute top-4 right-8 sm:right-16 pointer-events-none z-0">
        <svg width="120" height="44" viewBox="0 0 110 40" fill="none">
          <path 
            d="M 5 28 C 20 8, 30 38, 45 18 C 60 4, 70 32, 85 14 C 95 6, 102 24, 108 18" 
            stroke="#FFB800" 
            strokeWidth="2.8" 
            strokeLinecap="round" 
          />
        </svg>
      </div>


      {/* ================= MAIN CONTAINER ================= */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= TOP BRANDING HEADER ================= */}
        <div className="text-center mb-3 sm:mb-5">
          {/* Author Name with Top Sparks */}
          <div className="inline-flex items-center gap-2 relative">
            <span 
              className="text-[#124ce3] font-bold text-3xl sm:text-4xl md:text-[44px] tracking-wide"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              - Raviesha Agarwal
            </span>
            {/* 3 Golden Sparks */}
            <svg width="42" height="42" viewBox="0 0 34 34" fill="none" className="-mt-4 pointer-events-none">
              <line x1="8" y1="20" x2="2" y2="10" stroke="#FFB800" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="18" y1="16" x2="22" y2="4" stroke="#FFB800" strokeWidth="3.4" strokeLinecap="round" />
              <line x1="22" y1="22" x2="32" y2="20" stroke="#FFB800" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Subtitle */}
          <div className="mt-0.5">
            <h3 className="text-base sm:text-lg md:text-[19px] font-black tracking-[0.24em] text-[#0f172a] uppercase">
              SPEAK BOLDLY. LIVE FULLY.
            </h3>
            {/* Yellow Accent Underline */}
            <div className="w-24 sm:w-28 h-1 bg-[#FFB800] mx-auto mt-1 rounded-full" />
          </div>
        </div>


        {/* ================= MAIN GRID: 10 POINTS + CUTOUT HERO ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
          
          {/* ================= LEFT COLUMN: Headline & 10 Points Checklist ================= */}
          <div className="lg:col-span-7 flex flex-col">
            
            {/* Section Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-3 sm:mb-4"
            >
              {/* Yellow Double Quote Mark */}
              <div className="text-[#FFB800] font-serif font-black text-5xl sm:text-6xl leading-none -mb-2 sm:-mb-3 select-none">
                “
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl md:text-[50px] font-black text-[#111827] tracking-tight flex items-baseline flex-wrap gap-2.5">
                <span>This</span>
                <span className="relative inline-block text-[#124ce3]">
                  Is For You If...
                  {/* Yellow Underline Curve under 'Is For You' */}
                  <svg 
                    className="absolute -bottom-2.5 left-0 w-[90%] h-3.5 overflow-visible pointer-events-none" 
                    viewBox="0 0 160 8" 
                    fill="none"
                  >
                    <path 
                      d="M2 5C45 2, 105 6, 158 4" 
                      stroke="#FFB800" 
                      strokeWidth="3.5" 
                      strokeLinecap="round" 
                    />
                  </svg>
                </span>
              </h2>
            </motion.div>


            {/* The 10 Points List */}
            <div className="flex flex-col space-y-2 sm:space-y-2.5">
              {points.map((point, index) => (
                <motion.div
                  key={point.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="flex items-center gap-3.5 pb-2 border-b border-dashed border-slate-200/90 group hover:border-[#124ce3]/40 transition-colors"
                >
                  {/* Circular White Badge with Razor-Sharp Icon */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.08)] border border-slate-100 flex items-center justify-center p-2.5 shrink-0 transition-transform duration-300 group-hover:scale-105">
                    {point.renderIcon ? (
                      point.renderIcon()
                    ) : (
                      <img 
                        src={point.icon} 
                        alt="" 
                        className="w-full h-full object-contain select-none block" 
                      />
                    )}
                  </div>

                  {/* Golden Sparkle Star ✦ */}
                  <span className="text-[#FFB800] text-base sm:text-lg font-bold select-none shrink-0">
                    ✦
                  </span>

                  {/* Point Description */}
                  <p className="text-slate-900 text-[14.5px] sm:text-[15.5px] md:text-[16px] font-semibold leading-snug">
                    {point.text}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>


          {/* ================= RIGHT COLUMN: Full Cutout Hero Graphic ================= */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end items-end sticky top-24"
          >
            <div className="relative w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[520px] flex justify-center lg:justify-end items-end">
              <img 
                src="/assets/images/Untitled Design.png" 
                alt="Raviesha Agarwal - This Is For You If" 
                className="w-full h-auto max-h-[660px] sm:max-h-[720px] lg:max-h-[780px] object-contain object-bottom select-none block drop-shadow-xl"
              />
            </div>
          </motion.div>

        </div>


        {/* ================= CLOSING CLARITY CALL BANNER CARD ================= */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 sm:mt-20 max-w-[880px] mx-auto relative z-10 px-2 sm:px-4"
        >
          {/* The White Floating Card */}
          <div className="bg-white rounded-[28px] sm:rounded-[36px] shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-100/90 p-7 sm:p-10 relative text-center">
            {/* Top-Left Glowing Lightbulb Badge with Dashed Orbital Ring */}
            <div className="absolute -top-7 -left-3 sm:-top-9 sm:-left-6 w-16 h-16 sm:w-20 sm:h-20 select-none">
              <svg viewBox="0 0 80 80" className="w-full h-full filter drop-shadow-md">
                {/* Dashed outer ring */}
                <circle 
                  cx="40" 
                  cy="40" 
                  r="36" 
                  fill="none" 
                  stroke="#124ce3" 
                  strokeWidth="1.8" 
                  strokeDasharray="4 4" 
                  opacity="0.5" 
                />
                {/* Glowing warm yellow circle */}
                <circle 
                  cx="40" 
                  cy="40" 
                  r="29" 
                  fill="url(#yellowGlowGrad)" 
                  stroke="#F59E0B" 
                  strokeWidth="1.2" 
                />
                <defs>
                  <radialGradient id="yellowGlowGrad" cx="40%" cy="35%" r="60%">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </radialGradient>
                </defs>
                {/* Lightbulb Icon in Dark Ink */}
                <g stroke="#1E1B18" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <path d="M33 38a10 10 0 1 1 14 0c-1.5 2-2 3.5-2 5.5h-10c0-2-.5-3.5-2-5.5z" />
                  <line x1="36" y1="46" x2="44" y2="46" strokeWidth="2" />
                  <line x1="38" y1="49" x2="42" y2="49" strokeWidth="2" />
                  <path d="M37 38v-4a3 3 0 0 1 6 0v4" strokeWidth="1.6" />
                  <line x1="40" y1="18" x2="40" y2="21" strokeWidth="2" />
                  <line x1="26" y1="24" x2="28.5" y2="26.5" strokeWidth="2" />
                  <line x1="54" y1="24" x2="51.5" y2="26.5" strokeWidth="2" />
                  <line x1="20" y1="38" x2="23.5" y2="38" strokeWidth="2" />
                  <line x1="60" y1="38" x2="56.5" y2="38" strokeWidth="2" />
                </g>
              </svg>
            </div>

            {/* Card Heading */}
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 leading-snug tracking-tight">
              You are not behind. <br className="hidden sm:inline" />
              You were just never taught
            </h3>

            {/* Cursive Quote with Yellow Underline Curve */}
            <div className="mt-2 sm:mt-3 flex items-center justify-center gap-1.5 sm:gap-2 select-none flex-wrap">
              <span className="text-[#FFB800] font-serif font-black text-3xl sm:text-4xl md:text-5xl leading-none">“</span>
              <span 
                className="text-[#124ce3] font-bold text-3xl sm:text-4xl md:text-[46px] relative inline-block px-1"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                How to communicate right?
                {/* Yellow curved underline */}
                <svg className="absolute -bottom-2.5 left-0 w-full h-3.5 overflow-visible pointer-events-none" viewBox="0 0 240 8" fill="none">
                  <path d="M 2 5 C 70 2, 170 6, 238 4" stroke="#FFB800" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
              <span className="text-[#FFB800] font-serif font-black text-3xl sm:text-4xl md:text-5xl leading-none">”</span>
            </div>

            {/* Divider with Center 4-Point Golden Star */}
            <div className="relative my-5 sm:my-6 flex items-center justify-center">
              <div className="w-[85%] h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
              <span className="absolute bg-white px-3 text-[#FFB800] text-sm sm:text-base font-black">
                ✦
              </span>
            </div>

            {/* Bottom Line */}
            <p className="text-lg sm:text-xl md:text-2xl font-black text-slate-900">
              And that <span className="text-[#124ce3]">changes today.</span>
            </p>
          </div>

          {/* Centered CTA Pill Button with Flanking Dot Matrices */}
          <div className="relative mt-7 sm:mt-9 flex items-center justify-center">
            {/* Left Dot Matrix */}
            <motion.div
              animate={{ y: [-2.5, 2.5, -2.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:grid grid-cols-7 gap-1.5 mr-6 text-slate-300 pointer-events-none select-none"
            >
              {[...Array(21)].map((_, i) => (
                <motion.span
                  key={i}
                  animate={{
                    scale: [0.85, 1.25, 0.85],
                    opacity: [0.35, 0.9, 0.35],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: (i % 7) * 0.15,
                  }}
                  className="w-1.5 h-1.5 rounded-full bg-slate-400 block"
                />
              ))}
            </motion.div>

            {/* Pill Button */}
            <a 
              href="#claritycall"
              className="inline-flex items-center gap-3 sm:gap-4 bg-[#124ce3] hover:bg-[#0d3fc4] text-white font-black tracking-wider text-sm sm:text-base md:text-[17px] px-7 sm:px-10 py-2 sm:py-2.5 rounded-full shadow-[0_14px_30px_rgba(18,76,227,0.38)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] group"
            >
              {/* White circle with microphone */}
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-[#124ce3] flex items-center justify-center shadow-sm shrink-0">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                  <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                </svg>
              </span>
              <span>CONNECT WITH US FOR A COACHING PROGRAM</span>
              <span className="text-[#FFB800] text-lg sm:text-xl font-black transition-transform duration-300 group-hover:translate-x-1.5">
                ➔
              </span>
            </a>

            {/* Right Dot Matrix */}
            <motion.div
              animate={{ y: [2.5, -2.5, 2.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:grid grid-cols-7 gap-1.5 ml-6 text-slate-300 pointer-events-none select-none"
            >
              {[...Array(21)].map((_, i) => (
                <motion.span
                  key={i}
                  animate={{
                    scale: [0.85, 1.25, 0.85],
                    opacity: [0.35, 0.9, 0.35],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: ((20 - i) % 7) * 0.15,
                  }}
                  className="w-1.5 h-1.5 rounded-full bg-slate-400 block"
                />
              ))}
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ThisIsForYouSection;
