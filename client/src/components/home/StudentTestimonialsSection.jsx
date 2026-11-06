import React from 'react';
import { motion } from 'framer-motion';

// 4 Themed Photo Cards (Priya Sharma batch testimonials)
const featuredTestimonials = [
  {
    id: 1,
    name: 'Priya Sharma,',
    date: 'March 2025',
    dateBg: 'bg-[#F59E0B] text-white',
    quote:
      'Raviesha has this incredible ability to make you feel safe enough to be vulnerable and brave enough to grow. I walked in terrified of speaking, I walked out with a voice I didn\'t know I had.',
    theme: {
      accent: '#1D4ED8',
      border: 'border-[#1D4ED8]',
      badgeBg: 'bg-[#1D4ED8]',
      cardBg: 'bg-gradient-to-br from-[#EEF4FF] via-[#F8FAFF] to-white',
      borderColor: 'border-blue-100',
      shadow: 'hover:shadow-[0_16px_40px_rgba(29,78,216,0.12)]',
      quoteColor: '#1D4ED8',
      dotColor: '#1D4ED8',
      sparkColor: '#F59E0B',
    },
    doodleType: 'blue',
  },
  {
    id: 2,
    name: 'Priya Sharma,',
    date: 'March 2025',
    dateBg: 'bg-[#F59E0B] text-white',
    quote:
      'Raviesha has this incredible ability to make you feel safe enough to be vulnerable and brave enough to grow. I walked in terrified of speaking, I walked out with a voice I didn\'t know I had.',
    theme: {
      accent: '#EAB308',
      border: 'border-[#F59E0B]',
      badgeBg: 'bg-[#F59E0B]',
      cardBg: 'bg-gradient-to-br from-[#FFFDF0] via-[#FFFBEB] to-white',
      borderColor: 'border-amber-100',
      shadow: 'hover:shadow-[0_16px_40px_rgba(245,158,11,0.14)]',
      quoteColor: '#F59E0B',
      dotColor: '#F59E0B',
      sparkColor: '#F59E0B',
    },
    doodleType: 'yellow',
  },
  {
    id: 3,
    name: 'Priya Sharma,',
    date: 'March 2025',
    dateBg: 'bg-[#F59E0B] text-white',
    quote:
      'Raviesha has this incredible ability to make you feel safe enough to be vulnerable and brave enough to grow. I walked in terrified of speaking, I walked out with a voice I didn\'t know I had.',
    theme: {
      accent: '#7C3AED',
      border: 'border-[#7C3AED]',
      badgeBg: 'bg-[#7C3AED]',
      cardBg: 'bg-gradient-to-br from-[#F5F2FF] via-[#FAF8FF] to-white',
      borderColor: 'border-purple-100',
      shadow: 'hover:shadow-[0_16px_40px_rgba(124,58,237,0.12)]',
      quoteColor: '#7C3AED',
      dotColor: '#7C3AED',
      sparkColor: '#7C3AED',
    },
    doodleType: 'purple',
  },
  {
    id: 4,
    name: 'Priya Sharma,',
    date: 'March 2025',
    dateBg: 'bg-[#2DD4BF] text-teal-950 font-bold',
    quote:
      'Raviesha has this incredible ability to make you feel safe enough to be vulnerable and brave enough to grow. I walked in terrified of speaking, I walked out with a voice I didn\'t know I had.',
    theme: {
      accent: '#0D9488',
      border: 'border-[#0D9488]',
      badgeBg: 'bg-[#0D9488]',
      cardBg: 'bg-gradient-to-br from-[#F0FDFA] via-[#F4FBF9] to-white',
      borderColor: 'border-teal-100',
      shadow: 'hover:shadow-[0_16px_40px_rgba(13,148,136,0.12)]',
      quoteColor: '#0D9488',
      dotColor: '#0D9488',
      sparkColor: '#0D9488',
    },
    doodleType: 'teal',
  },
];

// 8 Extended Student Story Testimonials
const studentStories = [
  {
    id: 1,
    quote:
      'I knew I wanted to communicate like a senior, not like a junior. Working with Raviesha didn\'t just improve my vocabulary — it changed how I show up at work every single day.',
    punchline: 'For the first time, I feel like my communication matches my ambition.',
    author: 'Aarohi S.',
    role: 'Senior Marketing Manager, Dubai',
  },
  {
    id: 2,
    quote:
      'I had built incredible things, presented to 200 people, and still walked away feeling like I had let myself down. Raviesha helped me bridge that gap.',
    punchline: 'Now what comes out of me actually matches what I have inside.',
    author: 'Ritu M.',
    role: 'AI Product Manager',
  },
  {
    id: 3,
    quote:
      'I was prepared, I was knowledgeable — but the moment it was impromptu, I\'d miss the point and only realise it after walking out of the room.',
    punchline:
      'I now walk into stakeholder meetings with a quiet confidence I genuinely didn\'t think was possible for me.',
    author: 'Tarun K.',
    role: 'Director of People Systems, Global HR IT',
  },
  {
    id: 4,
    quote:
      'My problem was never a lack of opinion. It was saying the right thing, at the right time, without burning bridges.',
    punchline: 'I finally feel like I belong at the table I\'ve been sitting at.',
    author: 'Nishith R.',
    role: 'Senior Manager, AI Security — Databricks',
  },
  {
    id: 5,
    quote:
      'My work was speaking for itself — but I wasn\'t. Raviesha helped me understand that I\'m not just selling a service — I\'m selling trust.',
    punchline:
      'Now I walk into every meeting knowing exactly how to make people feel that.',
    author: 'Priya A.',
    role: 'Luxury Wedding Planner',
  },
  {
    id: 6,
    quote:
      'I had the ideas, I had the business — I just couldn\'t represent myself when it mattered.',
    punchline:
      'After working with Raviesha, I didn\'t just show up — I actually stayed in the conversation.',
    author: 'Yash B.',
    role: 'Entrepreneur & Founder',
  },
  {
    id: 7,
    quote:
      'For ten years, I let fear make my decisions for me. Raviesha understood that my block wasn\'t language — it was something far deeper.',
    punchline: 'I am no longer rejecting my calling.',
    author: 'Sunanda D.',
    role: 'Trauma Healer & Spiritual Coach',
  },
  {
    id: 8,
    quote:
      'I knew what I wanted to say. I just couldn\'t frame it powerfully.',
    punchline:
      'Raviesha gave me structure, expression, and the confidence to stop shrinking in rooms full of people who actually matter.',
    author: 'Kavita S.',
    role: 'Educator & Reading Program Trainer',
  },
];

// Reusable decorative dot grid matrix with floating & wave animation
const DotGridMatrix = ({ color = '#1D4ED8' }) => (
  <motion.div
    animate={{ y: [-2, 2, -2] }}
    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
    className="grid grid-cols-4 gap-1.5 opacity-70"
  >
    {[...Array(12)].map((_, i) => (
      <motion.span
        key={i}
        animate={{
          scale: [0.85, 1.25, 0.85],
          opacity: [0.35, 1, 0.35],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: (i % 4) * 0.2,
        }}
        className="w-1.5 h-1.5 rounded-full block"
        style={{ backgroundColor: color }}
      />
    ))}
  </motion.div>
);

// Reusable 3-ray burst spark doodle
const SparkRays = ({ color = '#F59E0B' }) => (
  <svg
    width="28"
    height="24"
    viewBox="0 0 28 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="overflow-visible"
  >
    <path
      d="M14 2L14 8"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M4 8L9 11.5"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M24 8L19 11.5"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

// Large Quote mark icon
const LargeQuoteIcon = ({ color = '#1D4ED8' }) => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
    className="opacity-90 flex-shrink-0"
  >
    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.324 1.458-4.542 3.654-4.542 5.377.348-.184.808-.291 1.348-.291 2.052 0 3.619 1.543 3.619 3.529 0 2.222-1.742 3.738-3.765 3.738-1.04 0-1.637-.417-2-.843zm10.5 0C14.053 16.227 13.5 15 13.5 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.324 1.458-4.542 3.654-4.542 5.377.348-.184.808-.291 1.348-.291 2.052 0 3.619 1.543 3.619 3.529 0 2.222-1.742 3.738-3.765 3.738-1.04 0-1.637-.417-2-.843z" />
  </svg>
);

const StudentTestimonialsSection = () => {
  return (
    <section className="pt-2 sm:pt-4 pb-4 sm:pb-6 lg:pb-8 bg-white relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= PART 1: 2x2 FEATURED TESTIMONIAL CARDS GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 xl:gap-10">
          {featuredTestimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className={`relative rounded-[26px] sm:rounded-[30px] p-6 sm:p-7 md:p-8 border ${item.theme.borderColor} ${item.theme.cardBg} ${item.theme.shadow} transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)]`}
            >
              
              {/* Background Shapes / Blobs depending on card theme */}
              {item.doodleType === 'yellow' && (
                <div className="absolute -top-16 -left-16 w-44 h-44 rounded-full bg-amber-200/30 blur-2xl pointer-events-none" />
              )}
              {item.doodleType === 'purple' && (
                <div className="absolute -top-16 -left-16 w-44 h-44 rounded-full bg-purple-200/35 blur-2xl pointer-events-none" />
              )}
              {item.doodleType === 'teal' && (
                <div className="absolute -bottom-14 -left-14 w-48 h-48 rounded-full bg-teal-200/35 blur-2xl pointer-events-none" />
              )}

              {/* Top Row / Card Body Content */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 relative z-10">
                
                {/* Avatar with Circular Badge & Accents */}
                <div className="relative flex-shrink-0 mx-auto sm:mx-0">
                  
                  {/* Top Spark Burst Rays */}
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 pointer-events-none">
                    <SparkRays color={item.theme.sparkColor} />
                  </div>

                  {/* Avatar Frame with Color Border */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32">
                    <img
                      src="/assets/images/student-priya.jpg"
                      alt={item.name}
                      className={`w-full h-full object-cover rounded-full border-[3.5px] ${item.theme.border} shadow-sm select-none`}
                    />

                    {/* Circular Quote Icon Badge at bottom-left */}
                    <div
                      className={`absolute -bottom-1 -left-1 sm:-bottom-1.5 sm:-left-1.5 w-8 h-8 sm:w-9 sm:h-9 ${item.theme.badgeBg} rounded-full flex items-center justify-center text-white shadow-md z-20`}
                    >
                      <svg
                        className="w-4 h-4 fill-white"
                        viewBox="0 0 24 24"
                      >
                        <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.324 1.458-4.542 3.654-4.542 5.377.348-.184.808-.291 1.348-.291 2.052 0 3.619 1.543 3.619 3.529 0 2.222-1.742 3.738-3.765 3.738-1.04 0-1.637-.417-2-.843zm10.5 0C14.053 16.227 13.5 15 13.5 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.324 1.458-4.542 3.654-4.542 5.377.348-.184.808-.291 1.348-.291 2.052 0 3.619 1.543 3.619 3.529 0 2.222-1.742 3.738-3.765 3.738-1.04 0-1.637-.417-2-.843z" />
                      </svg>
                    </div>
                  </div>

                  {/* Bottom Doodle Under Avatar */}
                  {/* Blue Card: Curved Dashed Line */}
                  {item.doodleType === 'blue' && (
                    <div className="absolute -bottom-3 -left-2 pointer-events-none opacity-70">
                      <svg width="48" height="28" viewBox="0 0 48 28" fill="none">
                        <path
                          d="M4 8 C14 26, 34 26, 44 10"
                          stroke="#93C5FD"
                          strokeWidth="2"
                          strokeDasharray="3 3"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  )}

                  {/* Yellow Card: Hand-drawn Swirl Loop */}
                  {item.doodleType === 'yellow' && (
                    <div className="absolute -bottom-4 -left-2 pointer-events-none opacity-85">
                      <svg width="34" height="24" viewBox="0 0 34 24" fill="none">
                        <path
                          d="M3 15C8 22 17 22 19 16C21 10 13 4 8 9C3 14 11 22 22 20C28 19 32 14 33 11"
                          stroke="#F59E0B"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  )}

                  {/* Purple Card: Paper Airplane with Dashed Trail */}
                  {item.doodleType === 'purple' && (
                    <div className="absolute -bottom-6 -right-8 pointer-events-none opacity-90 hidden sm:block">
                      <svg width="60" height="42" viewBox="0 0 60 42" fill="none">
                        <path
                          d="M2 35 C15 36, 28 28, 42 16"
                          stroke="#8B5CF6"
                          strokeWidth="1.8"
                          strokeDasharray="3 3"
                          strokeLinecap="round"
                        />
                        <g transform="translate(42, 6) rotate(15) scale(0.65)">
                          <polygon
                            points="0,0 26,12 0,24 6,12"
                            fill="#8B5CF6"
                            opacity="0.85"
                          />
                        </g>
                      </svg>
                    </div>
                  )}
                </div>

                {/* Right Side Info & Quote */}
                <div className="flex-1 min-w-0">
                  
                  {/* Header: Name, Date Badge, and Large Top-Right Quote Mark */}
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <div className="flex items-center flex-wrap gap-2.5">
                      <h4
                        className="text-2xl sm:text-[28px] font-bold text-[#124ce3] tracking-wide leading-none"
                        style={{ fontFamily: "'Caveat', cursive" }}
                      >
                        {item.name}
                      </h4>
                      <span
                        className={`text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:py-1 rounded-full uppercase tracking-wider shadow-xs ${item.dateBg}`}
                      >
                        {item.date}
                      </span>
                    </div>

                    {/* Top-Right Big Quote Mark */}
                    <div className="relative -top-1">
                      <LargeQuoteIcon color={item.theme.quoteColor} />
                    </div>
                  </div>

                  {/* Testimonial Quote Text */}
                  <p className="text-slate-800 text-[12px] sm:text-[13px] md:text-sm font-normal leading-relaxed text-left">
                    {item.quote}
                  </p>
                </div>
              </div>

              {/* Decorative Accents specific to each card */}
              
              {/* Teal Card: Top-Right Double Loop Squiggle */}
              {item.doodleType === 'teal' && (
                <div className="absolute top-2.5 right-14 pointer-events-none opacity-80 hidden sm:block">
                  <svg width="42" height="20" viewBox="0 0 42 20" fill="none">
                    <path
                      d="M2 14C8 6 14 6 18 10C22 14 26 14 30 10C34 6 38 6 41 9"
                      stroke="#0D9488"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}

              {/* Bottom-Right Dot Grid Matrix */}
              <div className="absolute bottom-3 right-4 pointer-events-none">
                <DotGridMatrix color={item.theme.dotColor} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= CALL TO ACTION BUTTON ================= */}
        {/* "SEE WHAT MY STUDENTS ARE SAYING" Pill Button (Smooth scrolls down to stories) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mt-6 sm:mt-8"
        >
          <a
            href="#student-stories"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('student-stories');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="group relative inline-flex items-center justify-center gap-3 sm:gap-4 bg-[#0042D9] hover:bg-[#0038BC] text-white rounded-full py-2.5 sm:py-3 px-5 sm:px-7 md:px-8 shadow-[0_8px_22px_rgba(0,66,217,0.3)] hover:shadow-[0_12px_28px_rgba(0,66,217,0.42)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.99] max-w-full"
          >
            {/* Left Circular White Badge with Speech Bubble Icon */}
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <svg
                className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#0042D9]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" />
                <circle cx="7.5" cy="10" r="1.3" fill="white" />
                <circle cx="12" cy="10" r="1.3" fill="white" />
                <circle cx="16.5" cy="10" r="1.3" fill="white" />
              </svg>
            </div>

            {/* Center Bold Uppercase Text - Clean and compact Poppins typography */}
            <span
              className="text-xs sm:text-sm md:text-[14.5px] font-bold tracking-wide uppercase text-white whitespace-nowrap"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              SEE WHAT MY MENTEES HAVE TO SAY
            </span>

            {/* Right Golden Yellow Bold Arrow */}
            <svg
              className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#FFC700] flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </motion.div>


        {/* ================= PART 2: "WHAT MY STUDENTS ARE SAYING" 8-CARD GRID ================= */}
        <div id="student-stories" className="mt-10 sm:mt-14 pt-4 sm:pt-6 relative scroll-mt-10">
          
          {/* Header Area with Whimsical Hand-Drawn Doodles */}
          <div className="relative mb-8 sm:mb-10">
            
            {/* Top-Left Blue Swirl Loop Doodle (Animated SVG Draw + Gentle Float) */}
            <motion.div 
              animate={{ rotate: [-2, 3, -2], y: [-2, 2, -2] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 sm:-top-14 -left-4 sm:-left-8 pointer-events-none select-none"
            >
              <svg width="70" height="90" viewBox="0 0 70 90" fill="none">
                <motion.path
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                  d="M38 12C32 2 18 4 14 18C10 32 24 42 36 34C48 26 44 8 28 6C12 4 4 28 6 52C8 76 26 84 46 80C56 78 66 70 68 58"
                  stroke="#124ce3"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Top-Right Blue Dashed Loop Arrow */}
            <motion.div 
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -top-6 sm:-top-8 right-6 sm:right-16 md:right-32 pointer-events-none select-none hidden sm:block"
            >
              <svg width="120" height="70" viewBox="0 0 120 70" fill="none">
                <path
                  d="M4 52C22 50 42 42 44 26C46 10 32 6 24 16C16 26 24 40 44 42C64 44 86 36 106 18C110 14 114 10 118 6"
                  stroke="#124ce3"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
                <path
                  d="M106 6L118 6L118 18"
                  stroke="#124ce3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            {/* Top-Right Golden Hand-Drawn Heart with Sparks */}
            <motion.div 
              animate={{ scale: [1, 1.08, 1], y: [0, -3, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 sm:top-8 right-4 sm:right-10 md:right-20 pointer-events-none select-none"
            >
              <svg width="60" height="55" viewBox="0 0 60 55" fill="none">
                <path
                  d="M30 46 C24 38, 12 28, 8 20 C4 12, 10 4, 18 6 C24 8, 28 14, 30 18 C32 14, 36 8, 42 6 C50 4, 56 12, 52 20 C48 28, 36 38, 30 46 Z"
                  stroke="#FFB800"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Tiny Sparks near heart */}
                <path d="M54 10L58 7" stroke="#FFB800" strokeWidth="2" strokeLinecap="round" />
                <path d="M56 22L60 22" stroke="#FFB800" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </motion.div>

            {/* Main Headline with Smooth Staggered Reveal Animation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-left"
            >
              <div className="inline-flex items-start gap-2">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black text-[#0f172a] tracking-tight leading-[1.08]">
                  <motion.span 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    What My Mentees
                  </motion.span>
                  <motion.span 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    Have to Say
                  </motion.span>
                </h2>
                {/* 3 Golden Sparks beside headline with gentle floating scale */}
                <motion.div 
                  animate={{ scale: [1, 1.25, 1], rotate: [0, 8, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="pt-1.5 sm:pt-2"
                >
                  <SparkRays color="#FFB800" />
                </motion.div>
              </div>

              {/* Cursive Subtitle with Pastel Yellow Highlighter Strip & Dashed Underline */}
              <div className="mt-3.5 sm:mt-4">
                <div className="relative inline-block origin-bottom-left -rotate-[0.5deg]">
                  <span
                    className="relative z-10 text-xl sm:text-2xl md:text-[28px] font-bold text-[#124ce3] tracking-wide"
                    style={{
                      fontFamily: "'Caveat', cursive",
                      background: 'linear-gradient(to top, rgba(254, 240, 138, 0.88) 0%, rgba(254, 240, 138, 0.88) 55%, transparent 55%)',
                      borderBottom: '2.5px dashed #F59E0B',
                      boxDecorationBreak: 'clone',
                      WebkitBoxDecorationBreak: 'clone',
                      paddingBottom: '2px',
                      paddingLeft: '4px',
                      paddingRight: '4px',
                    }}
                  >
                    Real people. Real breakthroughs. Real transformations.
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ================= 8 STORIES GRID (4x2 on Desktop, 2x4 on Tablet, 1 col on Mobile) ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative z-10">
            {studentStories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
                className="bg-white rounded-[22px] p-6 sm:p-6.5 border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(18,76,227,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Blue Quotation Marks */}
                  <div className="text-[#124ce3] font-serif font-black text-3xl sm:text-4xl leading-none mb-3 select-none">
                    “
                  </div>

                  {/* Body Quote */}
                  <p className="text-slate-700 text-[13px] sm:text-[13.5px] leading-relaxed font-normal mb-4">
                    {story.quote}
                  </p>

                  {/* Cursive Punchline with Pastel Yellow Highlighter Strip & Dashed Underline */}
                  <div className="mb-5 inline-block origin-bottom-left -rotate-[0.5deg]">
                    <span
                      className="relative inline font-['Caveat',cursive] font-bold text-[#124ce3] text-lg sm:text-[20px] leading-snug"
                      style={{
                        background: 'linear-gradient(to top, rgba(254, 240, 138, 0.9) 0%, rgba(254, 240, 138, 0.9) 58%, transparent 58%)',
                        borderBottom: '2.5px dashed #F59E0B',
                        boxDecorationBreak: 'clone',
                        WebkitBoxDecorationBreak: 'clone',
                        paddingBottom: '2px',
                        paddingLeft: '3px',
                        paddingRight: '3px',
                      }}
                    >
                      {story.punchline}
                    </span>
                  </div>
                </div>

                {/* Author Info */}
                <div className="pt-3.5 border-t border-slate-100 mt-auto">
                  <div className="font-bold text-slate-900 text-sm sm:text-[14.5px]">
                    — {story.author}
                  </div>
                  <div className="text-slate-500 text-xs sm:text-[12px] mt-0.5 leading-snug font-medium">
                    {story.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Doodles */}
          {/* Bottom-Left Yellow Rays */}
          <div className="absolute -bottom-2 left-2 pointer-events-none select-none">
            <SparkRays color="#FFB800" />
          </div>

          {/* Bottom-Right Blue Swirl Doodle */}
          <div className="absolute -bottom-2 right-4 pointer-events-none select-none">
            <svg width="50" height="32" viewBox="0 0 60 40" fill="none">
              <path
                d="M4 32C18 36 28 20 20 10C12 2 2 18 18 28C34 38 52 24 56 12"
                stroke="#124ce3"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

        </div>

      </div>
    </section>
  );
};

export default StudentTestimonialsSection;
