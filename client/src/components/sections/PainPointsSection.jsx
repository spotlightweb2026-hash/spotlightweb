import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as LucideIcons from 'lucide-react';


gsap.registerPlugin(ScrollTrigger);

const PainPointsSection = ({ data, slug }) => {
  const sectionRef = useRef(null);

  const isFounders =
    slug === 'founders' ||
    data?.banner?.title?.toLowerCase()?.includes('anti-group promise') ||
    (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('founder'));

  const isExecutives =
    slug === 'executives' ||
    data?.banner?.title?.toLowerCase()?.includes('corporate-speak') ||
    (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('executive'));

  const bannerTitle = isFounders
    ? 'The Anti group Promise'
    : isExecutives
      ? 'Diagnose. Ditch the corporate lingo and deliver your message with clarity, creativity and confidence.'
      : data?.banner?.title;

  const bannerBody = isFounders
    ? 'Raviesha works with one person at a time. Every session, every strategy, and every breakthrough is built entirely around you your voice, your goals, your high-stakes rooms.'
    : isExecutives
      ? 'A vision the room cannot feel will never move them.'
      : data?.banner?.body;

  const formatCardBody = (body) =>
    typeof body === 'string'
      ? body.replace(/(=\s*)(?!bland\s+)word\s+soup/gi, '$1bland word soup')
      : body;

  const renderIcon = (iconName, props = {}) => {
    const normalizedName = iconName
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
    const Icon = LucideIcons[normalizedName] || LucideIcons.Zap;
    return <Icon {...props} />;
  };

  useEffect(() => {
    if (!data) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.gsap-pain-up', 
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.3, scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
      );
      gsap.fromTo('.gsap-pain-card',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, scrollTrigger: { trigger: ".pain-grid", start: "top 75%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [data]);

  if (!data) return null;

  return (
    <section className="pain-section" id="pain-points" ref={sectionRef}>
      <div className="blueprint-grid-overlay"></div>
      
      <div className="container">
        
        <div className="section-header gsap-pain-up">
          <h2 className="section-h2" dangerouslySetInnerHTML={{ __html: data.titleHtml || data.title }} />
        </div>

        <div className="pain-grid">
          {data.cards?.map((card, idx) => (
            <div key={idx} className="pain-card card-rounded gsap-pain-card">
              <div className="pain-card-header">
                <div className="pain-badge pill">{card.badge || `Pattern 0${idx + 1}`}</div>
                <div className="pain-icon-visual">
                  {renderIcon(card.icon)}
                </div>
              </div>
              <h3 className="pain-h3">{card.title}</h3>
              <p className="pain-body" dangerouslySetInnerHTML={{ __html: formatCardBody(card.body) }} />
            </div>
          ))}
        </div>

        {data.banner && (
          <div className="anti-group-banner gsap-pain-up">
            <div className="banner-inner">
              <div className="banner-icon-box float-3d">
                {renderIcon(data.banner.icon)}
              </div>
              <div className="banner-content">
                <h4 className="banner-h4">{bannerTitle}</h4>
                <p className="banner-body">{bannerBody}</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default PainPointsSection;
