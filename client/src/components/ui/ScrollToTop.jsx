import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowUp } from 'lucide-react';


const ScrollToTop = () => {
  const btnRef = useRef(null);
  const trackRef = useRef(null);
  const carRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      
      const maxScroll = Math.max(scrollHeight - clientHeight, 1); 
      const scrollPercentage = scrollTop / maxScroll;
      
      if (trackRef.current && carRef.current) {
        const trackHeight = trackRef.current.clientHeight;
        const carHeight = carRef.current.clientHeight;
        const maxTravelDistance = trackHeight - carHeight;
        const currentY = scrollPercentage * maxTravelDistance;
        
        gsap.to(carRef.current, { y: currentY, duration: 0.1, ease: "none" });
      }

      if (scrollTop > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    if (carRef.current && btnRef.current) {
      btnRef.current.style.pointerEvents = 'none';

      gsap.to(carRef.current, {
        y: 0,
        scaleY: 1.4,
        scaleX: 0.8,
        duration: 0.4,
        ease: "back.out(1.7)",
        onComplete: () => {
          gsap.to(carRef.current, { scaleY: 1, scaleX: 1, duration: 0.2 });
        }
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      setTimeout(() => {
        setIsVisible(false);
        if (btnRef.current) btnRef.current.style.pointerEvents = 'auto';
      }, 800);
    }
  };

  return (
    <button 
      ref={btnRef}
      className={`stage-elevator ${isVisible ? 'is-visible' : ''}`} 
      id="scrollToTopBtn" 
      aria-label="Scroll to top"
      onClick={handleClick}
    >
      <div className="elevator-label">LIFT</div>
      
      <div ref={trackRef} className="elevator-track" id="elevatorTrack">
        <div ref={carRef} className="elevator-car" id="elevatorCar">
          <ArrowUp size={20} className="elevator-arrow" />
        </div>
      </div>
    </button>
  );
};

export default ScrollToTop;
