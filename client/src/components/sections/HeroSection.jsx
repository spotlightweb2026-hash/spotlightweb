import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import * as LucideIcons from 'lucide-react';

const HeroSection = ({ data, slug }) => {
  const sectionRef = useRef(null);
  
  const renderIcon = (iconName, props = {}) => {
    // Normalize icon name to PascalCase for Lucide
    const normalizedName = iconName
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
    
    const Icon = LucideIcons[normalizedName] || LucideIcons.Sparkles;
    return <Icon {...props} />;
  };

  useLayoutEffect(() => {
    if (!data) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(".gsap-text", 
        { y: 100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 }, 
        "+=0.2"
      )
      .fromTo(".gsap-fade",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15 },
        "-=0.8"
      )
      .fromTo(".gsap-img",
        { scale: 0.9, opacity: 0, y: 40 },
        { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "power3.out" },
        "-=1.2"
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [data]);

  if (!data) return null;

  // Split headline into lines if it's not already HTML
  const headlineLines = data.headlineHtml ? [data.headlineHtml] : (data.headline || "").split('\n');

  const isFounders = 
    slug === 'founders' ||
    data.eyebrowText?.toLowerCase()?.includes('founder') ||
    data.headlineHtml?.toLowerCase()?.includes('series a') ||
    (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('founder'));

  const isExecutives = 
    slug === 'executives' ||
    data.eyebrowText?.toLowerCase()?.includes('executive') ||
    data.headlineHtml?.toLowerCase()?.includes('leadership') ||
    (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('executive'));

  const portraitSrc = isFounders
    ? '/assets/images/foundersimg/founder.png'
    : isExecutives
    ? '/assets/images/executives/executiveshero.png'
    : (data.portraitUrl?.startsWith('assets') ? `/${data.portraitUrl}` : (data.portraitUrl || '/assets/images/foundersimg/founder.png'));

  const founderBodyHtml = `You built the product. You raised the team. <span class="text-cursive">You have everything except the room.</span>`;
  const bodyHtmlContent = isFounders ? founderBodyHtml : (data.bodyHtml || data.body);

  return (
    <section className="curvy-hero" id="hero" ref={sectionRef}>
      <div className="container hero-grid">
        
        <div className="hero-content">
          
          <div className="hero-eyebrow pill gsap-fade">
            <span className="eyebrow-icon">✦</span> 
            {data.eyebrowText}
          </div>

          <h1 className="hero-h1">
            {data.headlineHtml ? (
                <div dangerouslySetInnerHTML={{ __html: data.headlineHtml }} />
            ) : (
                headlineLines.map((line, i) => (
                    <div key={i} className="line-wrap">
                        <span className="gsap-text">{line}</span>
                    </div>
                ))
            )}
          </h1>

          <p className="hero-body gsap-fade" dangerouslySetInnerHTML={{ __html: bodyHtmlContent }} />

          <div className="hero-actions gsap-fade">
            <a href="#apply" className="btn-primary pill">
              {data.btnText} <span className="arrow">→</span>
            </a>
            <div className="status-chip pill">{data.statusChipText}</div>
          </div>
          
        </div>

        <div className="hero-visual gsap-img">
          <div className="visual-container">
            <img 
              src={portraitSrc} 
              alt="Executive Portrait" 
              className="rounded-portrait" 
            />
            
            {data.floatingIcons?.map((icon, idx) => {
                const posClasses = ["pos-top", "pos-bottom", "pos-right"];
                const delays = ["0s", "-2s", "-1s"];
                return (
                    <div key={idx} className={`floating-element float-3d ${posClasses[idx] || ""}`} style={{ animationDelay: delays[idx] }}>
                        {renderIcon(icon, { className: "emoji-icon" })}
                    </div>
                );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
