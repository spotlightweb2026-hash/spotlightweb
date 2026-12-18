import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as LucideIcons from 'lucide-react';


gsap.registerPlugin(ScrollTrigger);

const PhilosophySection = ({ data, slug }) => {
  const sectionRef = useRef(null);

  const isFounders =
    slug === 'founders' ||
    data?.titleHtml?.toLowerCase()?.includes('steve jobs') ||
    (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('founder'));

  const getCardBody = (card) => {
    if (
      card.title?.toLowerCase()?.includes('origin myth') ||
      (card.num === '01' && isFounders)
    ) {
      return "The moment you decided to build is the most powerful sentence in your pitch. Most founders never say it right.";
    }
    if (
      card.title?.toLowerCase()?.includes('visionary landing') ||
      (card.num === '03' && isFounders)
    ) {
      return "You know exactly where you are going but the room is still not sure they believe you?";
    }
    return card.body;
  };

  const renderIcon = (iconName, props = {}) => {
    const normalizedName = iconName
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
    const Icon = LucideIcons[normalizedName] || LucideIcons.Map;
    return <Icon {...props} />;
  };

  useEffect(() => {
    if (!data) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.gsap-fade', 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [data]);

  if (!data) return null;

  return (
    <section className="philosophy-section" id="process" ref={sectionRef}>
      <div className="container">
        
        <div className="section-header gsap-fade">
          <h2 className="section-h2" dangerouslySetInnerHTML={{ __html: data.titleHtml || data.title }} />
          <p className="phil-intro" dangerouslySetInnerHTML={{ __html: data.introText || data.intro }} />
        </div>

        <div className="phil-architecture-grid">
          {data.cards?.map((card, idx) => (
            <div key={idx} className="phil-dna-card gsap-fade">
              <div className="card-bg-num">{card.num || `0${idx + 1}`}</div>
              
              <div className="card-reveal-panel">
                 <img src={card.portraitUrl?.startsWith('assets') ? `/${card.portraitUrl}` : card.portraitUrl} alt={card.title} className="reveal-blueprint" />
              </div>

              <div className="card-base-content">
                <div className="phil-icon-visual">
                  {renderIcon(card.icon, { className: "phil-icon" })}
                </div>
                
                <h3 className="phil-h3">{card.title}</h3>
                <p className="phil-body">{getCardBody(card)}</p>
                
                <div className="phil-tag pill">{card.tag}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PhilosophySection;
