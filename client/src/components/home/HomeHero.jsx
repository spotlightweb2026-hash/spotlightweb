import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import StageVideoBackground from './StageVideoBackground';
import LogoMarquee from './LogoMarquee';

const HomeHero = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  // Force autoplay and muted on mount
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      
      const tryPlay = () => {
        const promise = video.play();
        if (promise !== undefined) {
          promise
            .then(() => setIsPlaying(true))
            .catch(() => {
              video.muted = true;
              video.play()
                .then(() => setIsPlaying(true))
                .catch(() => setIsPlaying(false));
            });
        }
      };

      tryPlay();
      video.addEventListener('loadedmetadata', tryPlay);
      return () => {
        video.removeEventListener('loadedmetadata', tryPlay);
      };
    }
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  };

  // Exact Speaking Human Profile with 3 Sound Waves Icon (matches image 1 1:1)
  const VoiceSpeakerIcon = () => (
    <svg 
      viewBox="0 0 32 32" 
      fill="none" 
      className="w-7 h-7 text-[#FFB800] shrink-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Sound Wave (large) */}
      <path 
        d="M10 11C6.5 15 6.5 21 10 25" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
      />
      {/* Middle Sound Wave */}
      <path 
        d="M13.5 13.5C11 16.5 11 20.5 13.5 23" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
      />
      {/* Inner Sound Wave (small, right in front of mouth) */}
      <path 
        d="M16.8 16C15.2 17.5 15.2 19.5 16.8 21" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
      />
      {/* Human Speaking Face Profile - Clean silhouette on the right matching Image 1 */}
      <path 
        d="M22 3.5L18.5 10.5L17 12L19 13.5L18.2 14.8L20 16L19 18.5C19.5 20.5 20.5 21.8 23 22.8C25 23.5 26.5 24.5 27 27" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );

  return (
    <section className="relative z-20 w-full min-h-[620px] sm:min-h-[680px] lg:min-h-[calc(100dvh)] flex flex-col justify-between text-white select-none bg-black">
      
      {/* 1. Full-Bleed Looping Background Video playing automatically */}
      <StageVideoBackground />

      {/* 2. Main Hero Content Container (2-Column Layout on Desktop) */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex-1 flex items-center pt-36 sm:pt-40 lg:pt-36 xl:pt-40 pb-20 sm:pb-24 lg:pb-24 xl:pb-28">
        
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-10 xl:gap-14 items-center">
          
          {/* Left Column: Heading, Subtitle, Tagline & CTA */}
          <div className="order-2 lg:order-1 flex flex-col items-start text-left">
            
            {/* Top Eyebrow Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-white text-zinc-950 px-4 sm:px-5 py-2 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.4)] border border-white/60 hover:scale-105 transition-transform cursor-default mb-4 sm:mb-5 lg:mb-4"
            >
              <span className="text-[#FFC107] text-xs sm:text-sm font-black">✦</span>
              <span className="text-[10.5px] sm:text-xs md:text-[13px] font-black uppercase tracking-wider text-slate-900 leading-tight">
                EVERYTHING YOU HAVE BUILT DESERVES TO BE HEARD.
              </span>
            </motion.div>

            {/* Subtitle: With RAVISHA AGRAWAL */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-baseline gap-2 drop-shadow-md mb-3.5 sm:mb-4 lg:mb-3"
            >
              <span className="text-xs sm:text-sm font-normal text-white/80 tracking-normal">With</span>
              <span className="text-sm sm:text-lg lg:text-xl font-black tracking-wider text-white uppercase">RAVISHA AGRAWAL</span>
            </motion.div>

            {/* Giant Headline: BUILD YOUR Authority */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1 mb-5 sm:mb-6 lg:mb-5"
            >
              <h1 className="text-[2.75rem] sm:text-6xl md:text-6xl lg:text-[4.2rem] xl:text-[5.2rem] font-black tracking-tight leading-[0.98] lg:leading-[1] uppercase text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                BUILD YOUR
              </h1>
              
              <div className="relative inline-block pt-1 pb-2 sm:pb-3">
                <span 
                  className="relative z-10 block text-[3rem] sm:text-6xl md:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] font-normal tracking-wide text-[#FFB800] leading-[0.95] drop-shadow-[0_0_30px_rgba(255,184,0,0.5)]"
                  style={{ 
                    fontFamily: "'Caveat', cursive",
                    transform: "rotate(-2deg)",
                    transformOrigin: "left center"
                  }}
                >
                  Authority
                </span>

                {/* White dotted underline */}
                <svg 
                  className="absolute bottom-0 left-0 w-full h-[5px] sm:h-[6px] pointer-events-none overflow-visible"
                  viewBox="0 0 100 4" 
                  preserveAspectRatio="none"
                  style={{
                    transform: "rotate(-5deg)",
                    transformOrigin: "left center"
                  }}
                >
                  <line 
                    x1="5" 
                    y1="-5" 
                    x2="100" 
                    y2="2" 
                    stroke="#FFFFFF" 
                    strokeWidth="3.5" 
                    strokeDasharray="1 7" 
                    strokeLinecap="round" 
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Tagline: Your Words Hold More Power Than You Think */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-xl md:text-2xl font-medium text-white flex flex-wrap items-center gap-1.5 drop-shadow-md leading-relaxed mb-6 sm:mb-8 lg:mb-8"
            >
              <span>Your Words</span>
              
              {/* Highlighted "Hold More Power" with Cursive Font, Blue Highlighter & Yellow Text */}
              <span 
                className="relative inline-flex items-center px-1.5 pb-0.5 mx-1"
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: "1.15em",
                  fontWeight: 700,
                  color: "#FFB800",
                  letterSpacing: "0.01em"
                }}
              >
                {/* Blue highlighter background behind text */}
                <span
                  className="absolute inset-x-0 pointer-events-none"
                  style={{
                    background: "rgba(26, 70, 184, 0.8)",
                    bottom: "16%",
                    height: "0.48em",
                    zIndex: 0,
                    borderRadius: "2px"
                  }}
                />
                
                <span className="relative z-10 text-[#FFB800]">Hold More Power</span>

                {/* Dashed yellow underline matching 2nd image */}
                <svg 
                  className="absolute -bottom-1 left-0 w-full h-[3.5px] pointer-events-none overflow-visible"
                  viewBox="0 0 100 4" 
                  preserveAspectRatio="none"
                >
                  <line 
                    x1="0" 
                    y1="2" 
                    x2="100" 
                    y2="2" 
                    stroke="#FFC107" 
                    strokeWidth="3" 
                    strokeDasharray="5 3" 
                    strokeLinecap="round" 
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>

              <span>Than You Think</span>
            </motion.div>

            {/* Blue CTA Button: UNLOCK YOUR VOICE NOW */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="w-full sm:w-auto"
            >
              <a 
                href="#apply"
                className="group relative inline-flex items-center justify-center gap-2.5 sm:gap-4 bg-[#0038A8] text-white px-6 sm:px-9 py-3 sm:py-3.5 rounded-full font-black text-xs sm:text-base uppercase tracking-wider border-[2px] sm:border-[2.5px] border-white shadow-[0_8px_30px_rgba(0,56,168,0.5)] hover:bg-[#003096] hover:scale-105 active:scale-95 transition-all duration-300 w-full sm:w-auto text-center cursor-pointer"
              >
                {/* Voice sound wave speaking profile icon */}
                <VoiceSpeakerIcon />
                
                {/* Button Text */}
                <span className="tracking-wide font-extrabold text-white text-[13px] sm:text-base whitespace-nowrap">
                  UNLOCK YOUR VOICE NOW
                </span>
                
                {/* Right Arrow matching Image 1 1:1 */}
                <svg 
                  viewBox="0 0 28 16" 
                  fill="none" 
                  className="w-5 sm:w-7 h-3.5 sm:h-4 text-[#FFB800] shrink-0 group-hover:translate-x-1.5 transition-transform duration-300" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    d="M2 8H25M17 2L25 8L17 14" 
                    stroke="currentColor" 
                    strokeWidth="2.6" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />
                </svg>
              </a>
            </motion.div>

          </div>

          {/* Right Column: Clean & Premium Video Showcase */}
          <motion.div 
            initial={{ opacity: 0, y: 25, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 w-full flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[600px] lg:max-w-[560px] xl:max-w-[600px]">
              
              {/* Outer Sleek Video Card with minimal clean border and soft natural shadow */}
              <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl shadow-black/70 bg-black">
                
                {/* Video Container (Native 16:9 Aspect Ratio) */}
                <div className="relative w-full aspect-video overflow-hidden bg-black">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                  >
                    <source src="/assets/images/video/home-hero-video.mp4" type="video/mp4" />
                    <source src="/assets/video/home-hero-video.mp4" type="video/mp4" />
                  </video>

                  {/* Badge: Stage & Spotlight In Action */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-[#FFB800] animate-pulse" />
                    <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-white/90">
                      Stage & Spotlight In Action
                    </span>
                  </div>

                  {/* Play / Pause Toggle Button */}
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md flex items-center justify-center text-white/90 hover:text-white border border-white/20 transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-lg"
                    title={isPlaying ? "Pause Video" : "Play Video"}
                    aria-label={isPlaying ? "Pause Video" : "Play Video"}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current translate-x-0.5" />
                    )}
                  </button>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>

      {/* 3. Bottom Brand Partner Logo Strip (Centered on boundary between Black Video & White Section) */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-30 w-full translate-y-1/2 sm:translate-y-1/2"
      >
        <LogoMarquee />
      </motion.div>

    </section>
  );
};

export default HomeHero;
