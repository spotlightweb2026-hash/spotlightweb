import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';


const CustomCursor = () => {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const outlinePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      
      // Move the sharp dot instantly
      gsap.to(dotRef.current, {
        x: mousePos.current.x - 4,
        y: mousePos.current.y - 4,
        duration: 0
      });
    };

    const animate = () => {
      // Lerp formula: current + (target - current) * speed
      outlinePos.current.x += (mousePos.current.x - outlinePos.current.x) * 0.15;
      outlinePos.current.y += (mousePos.current.y - outlinePos.current.y) * 0.15;

      gsap.set(outlineRef.current, {
        x: outlinePos.current.x - 20,
        y: outlinePos.current.y - 20
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    const animId = requestAnimationFrame(animate);

    // Magnetic Hover Detection
    const updateInteractivity = () => {
      const interactiveElements = document.querySelectorAll('a, button, .phil-dna-card, .pain-card, .trait-card');
      interactiveElements.forEach((el) => {
        el.onmouseenter = () => {
          outlineRef.current?.classList.add("cursor-active");
          gsap.to(dotRef.current, { scale: 0, duration: 0.2 });
        };
        el.onmouseleave = () => {
          outlineRef.current?.classList.remove("cursor-active");
          gsap.to(dotRef.current, { scale: 1, duration: 0.2 });
        };
      });
    };

    // Run initially and then observe for DOM changes if needed, 
    // but in React we can also just run it on mount or after navigation.
    updateInteractivity();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" id="cursorDot"></div>
      <div ref={outlineRef} className="cursor-outline" id="cursorOutline"></div>
    </>
  );
};

export default CustomCursor;
