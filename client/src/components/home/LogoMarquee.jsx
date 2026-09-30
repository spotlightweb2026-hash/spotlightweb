import React from 'react';
import { motion } from 'framer-motion';

const BRAND_BLUE = '#003DA6';

const logos = [
  {
    id: 'facebook',
    content: (
      <span style={{ fontWeight: 800, color: BRAND_BLUE, fontSize: '20px', fontFamily: 'Arial, sans-serif', letterSpacing: '-0.5px' }}>
        facebook
      </span>
    ),
  },
  {
    id: 'microsoft',
    content: (
      <div className="flex items-center gap-2 shrink-0">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', width: '16px', height: '16px', flexShrink: 0 }}>
          <span style={{ background: BRAND_BLUE, display: 'block' }}></span>
          <span style={{ background: BRAND_BLUE, display: 'block' }}></span>
          <span style={{ background: BRAND_BLUE, display: 'block' }}></span>
          <span style={{ background: BRAND_BLUE, display: 'block' }}></span>
        </div>
        <span style={{ fontWeight: 600, color: BRAND_BLUE, fontSize: '15px', fontFamily: 'Arial, sans-serif' }}>
          Microsoft
        </span>
      </div>
    ),
  },
  {
    id: 'siemens',
    content: (
      <span style={{ fontWeight: 900, color: BRAND_BLUE, fontSize: '15px', letterSpacing: '2.5px', fontFamily: 'Arial, sans-serif', textTransform: 'uppercase' }}>
        SIEMENS
      </span>
    ),
  },
  {
    id: 'hsbc',
    content: (
      <div className="flex items-center gap-2 shrink-0">
        <svg viewBox="0 0 32 20" style={{ width: '28px', height: '20px', flexShrink: 0 }}>
          <polygon points="0,10 8,0 8,20" fill={BRAND_BLUE} />
          <polygon points="32,10 24,0 24,20" fill={BRAND_BLUE} />
          <polygon points="8,0 24,0 16,10" fill={BRAND_BLUE} />
          <polygon points="8,20 24,20 16,10" fill={BRAND_BLUE} />
          <polygon points="8,0 16,10 8,20" fill="#FFFFFF" />
          <polygon points="24,0 16,10 24,20" fill="#FFFFFF" />
        </svg>
        <span style={{ fontWeight: 700, color: BRAND_BLUE, fontSize: '14px', letterSpacing: '1.5px', fontFamily: 'Arial, sans-serif', textTransform: 'uppercase' }}>
          HSBC
        </span>
      </div>
    ),
  },
  {
    id: 'cuna',
    content: (
      <div className="flex items-center gap-1.5 shrink-0">
        <svg viewBox="0 0 24 24" style={{ width: '18px', height: '18px', flexShrink: 0 }} fill="none">
          <circle cx="12" cy="7.5" r="2.8" stroke={BRAND_BLUE} strokeWidth="2.2" />
          <circle cx="12" cy="7.5" r="1" fill={BRAND_BLUE} />
          <path d="M5.5 20.5C5.5 15.5 8.2 12.5 12 12.5C15.8 12.5 18.5 15.5 18.5 20.5" stroke={BRAND_BLUE} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <span style={{ color: BRAND_BLUE, fontWeight: 300, fontSize: '14px', margin: '0 2px' }}>|</span>
        <span style={{ fontWeight: 700, color: BRAND_BLUE, fontSize: '11.5px', letterSpacing: '0.8px', fontFamily: 'Arial, sans-serif', textTransform: 'uppercase' }}>
          CUNA MUTUAL <span style={{ fontWeight: 300 }}>GROUP</span>
        </span>
      </div>
    ),
  },
  {
    id: 'commonwealth',
    content: (
      <span style={{ fontWeight: 900, color: BRAND_BLUE, fontSize: '14px', fontFamily: 'Arial, sans-serif', letterSpacing: '-0.3px' }}>
        Commonwealth<span style={{ fontWeight: 400 }}>Bank</span>
      </span>
    ),
  },
];

const LogoMarquee = () => {
  return (
    <div className="w-full flex justify-center px-4">
      {/* Floating White Card */}
      <div className="bg-white rounded-2xl py-3.5 px-6 sm:px-10 lg:px-12 shadow-[0_20px_50px_rgba(0,0,0,0.35)] border border-slate-200/90 max-w-5xl w-full relative overflow-hidden">
        
        {/* ================= DESKTOP VIEW: Exact Original Static Full-Width Spread ================= */}
        <div className="hidden md:flex items-center justify-between gap-6 lg:gap-10 w-full select-none">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="flex items-center shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            >
              {logo.content}
            </div>
          ))}
        </div>

        {/* ================= MOBILE VIEW: Smooth Auto-Scrolling Ticker ================= */}
        <div className="flex md:hidden relative overflow-hidden w-full">
          {/* Soft edge gradient masks */}
          <div className="absolute left-0 inset-y-0 w-8 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 inset-y-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />

          <div className="flex w-max">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 20,
                  ease: 'linear',
                },
              }}
              className="flex items-center gap-8 shrink-0 pr-8"
            >
              {[...logos, ...logos].map((logo, idx) => (
                <div
                  key={idx}
                  className="shrink-0 flex items-center cursor-pointer hover:opacity-80 transition-opacity select-none"
                >
                  {logo.content}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LogoMarquee;
