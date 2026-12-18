import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as LucideIcons from 'lucide-react';


gsap.registerPlugin(ScrollTrigger);

const AuthoritySection = ({ data, slug }) => {
  const sectionRef = useRef(null);

  const isFounders =
    slug === 'founders' ||
    data?.quoteHtml?.toLowerCase()?.includes('capital follows') ||
    data?.quote?.toLowerCase()?.includes('capital follows') ||
    (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('founder'));

  const eyebrowText =
    isFounders || !data?.eyebrowText || /why\s+train\s+with\s+us/i.test(data.eyebrowText)
      ? 'What makes our coaching one of a kind'
      : data.eyebrowText;

  const getItemTitle = (item) => {
    if (isFounders && item.title?.toLowerCase()?.includes('discreet')) {
      return 'Elite and personalised';
    }
    if (item.title?.trim()?.toLowerCase() === 'proven results') {
      return 'Board room ready';
    }
    return item.title;
  };

  const renderIcon = (iconName, props = {}) => {
    const normalizedName = iconName
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
    const Icon = LucideIcons[normalizedName] || LucideIcons.Award;
    return <Icon {...props} />;
  };

  useEffect(() => {
    if (!data) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.gsap-auth-left', 
        { x: -60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } }
      );
      gsap.fromTo('.gsap-auth-item',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, scrollTrigger: { trigger: ".auth-right", start: "top 70%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [data]);

  if (!data) return null;

  return (
    <section className="authority-section" id="authority" ref={sectionRef}>
      <div className="auth-grid-overlay"></div>
      
      <div className="container auth-grid">
        
        <div className="auth-left gsap-auth-left">
          <div className="auth-eyebrow glass-pill">
            {renderIcon(data.eyebrowIcon || 'award', { className: "eyebrow-icon" })}
            <span>{eyebrowText}</span>
          </div>
          
          <h2 className="auth-quote" dangerouslySetInnerHTML={{ __html: data.quoteHtml || data.quote }} />
          
          <div className="auth-3d-shield float-3d">
            {renderIcon(data.shieldIcon || 'shield-check')}
          </div>
        </div>

        <div className="auth-right">
          {data.items?.map((item, idx) => (
            <div key={idx} className="auth-check-item gsap-auth-item">
              <div className="path-visual">
                <div className="check-node"><LucideIcons.Check size={20} /></div>
                {idx < data.items.length - 1 && <div className="path-line"></div>}
              </div>
              <div className="check-content">
                <h3 className="check-h3">{getItemTitle(item)}</h3>
                <p className="check-body" dangerouslySetInnerHTML={{ __html: item.body }} />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AuthoritySection;
