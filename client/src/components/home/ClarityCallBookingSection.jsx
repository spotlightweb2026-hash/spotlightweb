import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ClarityCallBookingSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-white relative overflow-hidden pt-2 sm:pt-3 lg:pt-5 pb-12 sm:pb-16 lg:pb-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= TOP PART: 2-COLUMN CLARITY CALL BOOKING ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-stretch">
          
          {/* ================= LEFT CARD: WHAT YOU WILL DISCOVER ================= */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-white border border-slate-100 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 md:p-10 shadow-[0_10px_35px_rgba(0,0,0,0.05)] flex flex-col justify-between"
          >
            <div>
              {/* Card Header Title */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-snug">
                Want to get on a <br className="hidden sm:block" />
                clarity call with{' '}
                <span className="relative inline-block origin-bottom-left -rotate-[1deg]">
                  <span
                    className="text-[#124ce3] font-bold text-3xl sm:text-4xl relative z-10"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Ravisha?
                  </span>
                  {/* Yellow curved highlighter underline stroke */}
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-2.5 overflow-visible pointer-events-none"
                    viewBox="0 0 100 8"
                    fill="none"
                  >
                    <path
                      d="M 2 5 C 30 2, 70 6, 98 4"
                      stroke="#FFB800"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h3>

              {/* 3 Feature Items with Dashed Separators */}
              <div className="mt-8 space-y-6">
                
                {/* Item 1: Exactly where your communication is breaking down */}
                <div className="flex items-center gap-4 sm:gap-5 pb-6 border-b border-dashed border-slate-200/90">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden flex-shrink-0 shadow-xs">
                    <img
                      src="/assets/images/icons/clarity-breakdown.png"
                      alt="Communication breakdown icon"
                      className="w-full h-full object-cover select-none"
                    />
                  </div>
                  <p className="text-slate-800 font-semibold text-base sm:text-lg leading-snug">
                    Exactly where your communication is breaking down
                  </p>
                </div>

                {/* Item 2: Why everything you have tried so far hasn't worked */}
                <div className="flex items-center gap-4 sm:gap-5 pb-6 border-b border-dashed border-slate-200/90">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden flex-shrink-0 shadow-xs">
                    <img
                      src="/assets/images/icons/clarity-brain.png"
                      alt="Brain thought tangle icon"
                      className="w-full h-full object-cover select-none"
                    />
                  </div>
                  <p className="text-slate-800 font-semibold text-base sm:text-lg leading-snug">
                    Why everything you have tried so far hasn't worked
                  </p>
                </div>

                {/* Item 3: The one shift that will make the biggest difference for you */}
                <div className="flex items-center gap-4 sm:gap-5 pb-2">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden flex-shrink-0 shadow-xs">
                    <img
                      src="/assets/images/icons/clarity-target.png"
                      alt="Target bullseye arrow icon"
                      className="w-full h-full object-cover select-none"
                    />
                  </div>
                  <p className="text-slate-800 font-semibold text-base sm:text-lg leading-snug">
                    The one shift that will make the biggest difference for you
                  </p>
                </div>

              </div>
            </div>

            {/* Bottom Highlight Box: 60 minutes dedicated entirely to you */}
            <div className="mt-8 bg-[#EEF4FF] rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 border border-blue-100/70">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex-shrink-0 flex items-center justify-center">
                <img
                  src="/assets/images/icons/clarity-shield.png"
                  alt="Security shield icon"
                  className="w-full h-full object-contain select-none drop-shadow-sm"
                />
              </div>
              <p className="text-slate-800 text-xs sm:text-sm leading-relaxed font-medium">
                This is not a sales call. This is not a group session. This is 60 minutes dedicated{' '}
                <strong className="text-[#0047FF] font-bold">entirely to you.</strong>
              </p>
            </div>
          </motion.div>

          {/* ================= RIGHT CARD: ROYAL BLUE BOOKING FORM ================= */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-[#0047FF] rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 md:p-10 text-white shadow-[0_16px_45px_rgba(0,71,255,0.28)] flex flex-col justify-between"
          >
            <div>
              {/* Form Heading */}
              <div className="mb-6">
                <h3 className="text-2xl sm:text-3xl lg:text-[32px] font-black uppercase tracking-tight text-white leading-tight">
                  BOOK YOUR <br />
                  FREE CLARITY CALL
                </h3>
                {/* Yellow curved stroke under title */}
                <div className="w-24 h-1.5 bg-[#FFB800] rounded-full mt-2" />
              </div>

              {/* Booking Form */}
              {submitted ? (
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center py-10 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-400/20 text-emerald-300 mx-auto flex items-center justify-center font-bold text-2xl">
                    ✓
                  </div>
                  <h4 className="text-xl font-bold text-white">Call Request Received!</h4>
                  <p className="text-white/80 text-sm max-w-sm mx-auto">
                    Thank you, {formData.name || 'there'}! We will confirm your preferred slot via email and WhatsApp.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-[#FFB800] underline pt-2"
                  >
                    Book another slot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-3.5">
                  
                  {/* 1. Full Name */}
                  <div className="bg-white rounded-xl px-4 py-3 sm:py-3.5 flex items-center gap-3 shadow-xs">
                    <svg
                      className="w-5 h-5 text-slate-500 flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm sm:text-base font-medium outline-none"
                    />
                  </div>

                  {/* 2. Email Address */}
                  <div className="bg-white rounded-xl px-4 py-3 sm:py-3.5 flex items-center gap-3 shadow-xs">
                    <svg
                      className="w-5 h-5 text-slate-500 flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm sm:text-base font-medium outline-none"
                    />
                  </div>

                  {/* 3. Phone Number */}
                  <div className="bg-white rounded-xl px-4 py-3 sm:py-3.5 flex items-center gap-3 shadow-xs">
                    <svg
                      className="w-5 h-5 text-slate-500 flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm sm:text-base font-medium outline-none"
                    />
                  </div>

                  {/* 4. Preferred Date */}
                  <div className="bg-white rounded-xl px-4 py-3 sm:py-3.5 flex items-center gap-3 shadow-xs">
                    <svg
                      className="w-5 h-5 text-slate-500 flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect width="18" height="18" x="3" y="4" rx="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Preferred Date"
                      onFocus={(e) => (e.target.type = 'date')}
                      onBlur={(e) => {
                        if (!e.target.value) e.target.type = 'text';
                      }}
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm sm:text-base font-medium outline-none"
                    />
                  </div>

                  {/* 5. Preferred Time */}
                  <div className="bg-white rounded-xl px-4 py-3 sm:py-3.5 flex items-center gap-3 shadow-xs">
                    <svg
                      className="w-5 h-5 text-slate-500 flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Preferred Time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm sm:text-base font-medium outline-none"
                    />
                  </div>

                  {/* Golden-Yellow Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#FFB800] hover:bg-[#FFA500] text-slate-950 font-black text-base sm:text-lg tracking-wider uppercase rounded-xl py-3.5 sm:py-4 px-6 shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>BOOK MY CALL</span>
                      <span className="text-xl font-extrabold">→</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Privacy Footnote */}
            <div className="flex items-center justify-center gap-2 text-white/80 text-xs sm:text-[13px] text-center mt-4 pt-1 font-normal">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
              </svg>
              <span>Your information is 100% safe and secure.</span>
            </div>
          </motion.div>

        </div>

        {/* ================= BOTTOM PART: "LET'S GROW TOGETHER" SOCIAL FOLLOWER CARD ================= */}
        <div className="mt-8 sm:mt-10 lg:mt-12 relative max-w-4xl mx-auto">
          
          {/* Subtle Dot Matrix on Far Left with extra gap and wave animation */}
          <div className="absolute -left-8 sm:-left-12 lg:-left-16 top-1/2 -translate-y-1/2 pointer-events-none hidden md:block select-none z-0">
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="grid grid-cols-4 gap-2.5"
            >
              {[...Array(24)].map((_, i) => (
                <motion.span
                  key={i}
                  animate={{
                    opacity: [0.2, 0.65, 0.2],
                    scale: [0.9, 1.15, 0.9],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: (i % 6) * 0.18,
                  }}
                  className="w-1.5 h-1.5 rounded-full bg-[#0047FF] block"
                />
              ))}
            </motion.div>
          </div>

          {/* Subtle Dot Matrix on Far Right with extra gap and wave animation */}
          <div className="absolute -right-8 sm:-right-12 lg:-right-16 top-1/2 -translate-y-1/2 pointer-events-none hidden md:block select-none z-0">
            <motion.div
              animate={{ y: [4, -4, 4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="grid grid-cols-4 gap-2.5"
            >
              {[...Array(24)].map((_, i) => (
                <motion.span
                  key={i}
                  animate={{
                    opacity: [0.2, 0.65, 0.2],
                    scale: [0.9, 1.15, 0.9],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: ((23 - i) % 6) * 0.18,
                  }}
                  className="w-1.5 h-1.5 rounded-full bg-[#0047FF] block"
                />
              ))}
            </motion.div>
          </div>

          {/* Title Row with Blue Lines & Golden Sparks */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-3.5 mb-3 sm:mb-5 select-none px-2">
            {/* Left Blue Line */}
            <div className="w-6 sm:w-14 h-0.5 bg-[#0047FF] rounded-full shrink-0" />
            
            {/* Left 3 Golden Sparks */}
            <svg width="18" height="14" viewBox="0 0 28 24" fill="none" className="shrink-0">
              <path d="M14 2L14 8" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M4 8L9 11.5" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M24 8L19 11.5" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
            </svg>

            {/* Title Text */}
            <h4 className="text-[11px] sm:text-sm md:text-base font-black tracking-wider sm:tracking-widest uppercase text-slate-900 font-sans whitespace-nowrap">
              LET'S GROW TOGETHER
            </h4>

            {/* Right 3 Golden Sparks */}
            <svg width="18" height="14" viewBox="0 0 28 24" fill="none" className="shrink-0">
              <path d="M14 2L14 8" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M4 8L9 11.5" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M24 8L19 11.5" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
            </svg>

            {/* Right Blue Line */}
            <div className="w-6 sm:w-14 h-0.5 bg-[#0047FF] rounded-full shrink-0" />
          </div>

          {/* Social Platforms 3-Column Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl sm:rounded-2xl p-2 sm:p-5 lg:p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)]"
          >
            <div className="grid grid-cols-3 divide-x divide-slate-100 items-center">
              
              {/* 1. YouTube */}
              <a 
                href="https://www.youtube.com/@RavishaAgarwalPublicSpeaker"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-center px-1 sm:px-3 py-1 sm:py-0 group cursor-pointer hover:opacity-90 transition-opacity"
              >
                <div className="flex items-center justify-center gap-1.5 sm:gap-2.5">
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-[#FF0000] flex items-center justify-center text-white shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                    <svg className="w-3.5 h-3.5 sm:w-5 sm:h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M21.58 7.19a2.7 2.7 0 0 0-1.9-1.9C18 5 12 5 12 5s-6 0-7.68.29a2.7 2.7 0 0 0-1.9 1.9C2.13 8.87 2.13 12 2.13 12s0 3.13.29 4.81a2.7 2.7 0 0 0 1.9 1.9C6 19 12 19 12 19s6 0 7.68-.29a2.7 2.7 0 0 0 1.9-1.9c.29-1.68.29-4.81.29-4.81s0-3.13-.29-4.81zM10 15V9l5.2 3-5.2 3z" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-xl lg:text-2xl font-black text-slate-900 group-hover:text-[#FF0000] transition-colors">
                    32.4K+
                  </span>
                </div>
                <div className="mt-1 sm:mt-1.5 relative inline-block text-center">
                  <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-slate-800 whitespace-nowrap">
                    <span className="hidden sm:inline">Subscribe on </span>YouTube
                  </span>
                  {/* Red curved underline */}
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-1 sm:h-1.5 overflow-visible pointer-events-none"
                    viewBox="0 0 120 6"
                    fill="none"
                  >
                    <path
                      d="M 2 4 C 40 1, 80 5, 118 3"
                      stroke="#FF0000"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </a>

              {/* 2. Instagram */}
              <a
                href="https://www.instagram.com/ravishaagarwal5/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-center px-1 sm:px-3 py-1 sm:py-0 group cursor-pointer hover:opacity-90 transition-opacity"
              >
                <div className="flex items-center justify-center gap-1.5 sm:gap-2.5">
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-[#FF7A00] via-[#FF0169] to-[#D300C5] flex items-center justify-center text-white shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                    <svg className="w-3.5 h-3.5 sm:w-5 sm:h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-xl lg:text-2xl font-black text-slate-900 group-hover:text-[#E1306C] transition-colors">
                    102K+
                  </span>
                </div>
                <div className="mt-1 sm:mt-1.5 relative inline-block text-center">
                  <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-slate-800 whitespace-nowrap">
                    <span className="hidden sm:inline">Follow on </span>Instagram
                  </span>
                  {/* Pink/Magenta curved underline */}
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-1 sm:h-1.5 overflow-visible pointer-events-none"
                    viewBox="0 0 120 6"
                    fill="none"
                  >
                    <path
                      d="M 2 4 C 40 1, 80 5, 118 3"
                      stroke="#E1306C"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </a>

              {/* 3. LinkedIn */}
              <div className="flex flex-col items-center text-center px-1 sm:px-3 py-1 sm:py-0">
                <div className="flex items-center justify-center gap-1.5 sm:gap-2.5">
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-[#0A66C2] flex items-center justify-center text-white shadow-xs shrink-0 font-bold text-xs sm:text-lg">
                    in
                  </div>
                  <span className="text-xs sm:text-xl lg:text-2xl font-black text-slate-900">
                    42.5K+
                  </span>
                </div>
                <div className="mt-1 sm:mt-1.5 relative inline-block text-center">
                  <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-slate-800 whitespace-nowrap">
                    <span className="hidden sm:inline">Follow on </span>LinkedIn
                  </span>
                  {/* Blue curved underline */}
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-1 sm:h-1.5 overflow-visible pointer-events-none"
                    viewBox="0 0 120 6"
                    fill="none"
                  >
                    <path
                      d="M 2 4 C 40 1, 80 5, 118 3"
                      stroke="#0A66C2"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ClarityCallBookingSection;
