import React, { useRef, useEffect } from 'react';

const StageVideoBackground = () => {
  const videoRef = useRef(null);

  // Reliable public video sources
  const videoSources = [
    'https://assets.mixkit.co/videos/preview/mixkit-speaker-at-a-conference-gives-a-speech-41388-large.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
  ];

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
          promise.catch(() => {
            // Retry on interaction or when ready
            video.muted = true;
            video.play().catch(() => {});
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

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-black pointer-events-none select-none z-0">
      
      {/* 1. Underlying Dark Stage Purple Glow */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 90% 70% at 75% 50%, rgba(126, 34, 206, 0.45) 0%, rgba(76, 29, 149, 0.3) 40%, rgba(5, 3, 10, 0.95) 80%),
            linear-gradient(180deg, #05020A 0%, #0A0515 50%, #040108 100%)
          `
        }}
      />

      {/* 2. Full Background Looping Video - Automatically playing across the entire screen */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover object-center z-1 opacity-80"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        {videoSources.map((src, idx) => (
          <source key={idx} src={src} type="video/mp4" />
        ))}
      </video>

      {/* 3. Stage Gradient Overlay for Text Readability & Cinematic Ambience */}
      <div 
        className="absolute inset-0 z-2"
        style={{
          background: `
            linear-gradient(90deg, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.75) 45%, rgba(0, 0, 0, 0.25) 75%, rgba(0, 0, 0, 0.6) 100%),
            linear-gradient(0deg, rgba(0, 0, 0, 0.85) 0%, transparent 20%, transparent 80%, rgba(0, 0, 0, 0.7) 100%)
          `
        }}
      />

      {/* 4. Subtle Stage Diagonal Red Carpet Glow (matching screenshot atmosphere) */}
      <div 
        className="absolute bottom-0 right-0 w-[60%] h-[35%] z-2 opacity-60 pointer-events-none"
        style={{
          background: 'linear-gradient(130deg, transparent 40%, rgba(220, 38, 38, 0.4) 60%, rgba(185, 28, 28, 0.75) 90%)',
          clipPath: 'polygon(55% 100%, 100% 40%, 100% 100%, 0% 100%)',
          filter: 'blur(2px)'
        }}
      />

    </div>
  );
};

export default StageVideoBackground;
