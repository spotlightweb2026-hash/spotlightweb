import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as LucideIcons from 'lucide-react';


gsap.registerPlugin(ScrollTrigger);

const CTASection = ({ data, slug }) => {
  const sectionRef = useRef(null);

  const isFounders = 
    slug === 'founders' ||
    data?.titleHtml?.toLowerCase()?.includes('picture this') ||
    data?.title?.toLowerCase()?.includes('picture this') ||
    (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('founder'));

  const isExecutives = 
    slug === 'executives' ||
    data?.titleHtml?.toLowerCase()?.includes('legacy') ||
    data?.title?.toLowerCase()?.includes('legacy') ||
    (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('executive'));

  const portraitSrc = isFounders
    ? '/assets/images/foundersimg/Picture.png'
    : isExecutives
    ? '/assets/images/executives/Legacy.png'
    : (data?.portraitUrl?.startsWith('assets') ? `/${data.portraitUrl}` : (data?.portraitUrl || '/assets/images/foundersimg/Picture.png'));

  const renderIcon = (iconName, props = {}) => {
    const normalizedName = iconName
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
    const Icon = LucideIcons[normalizedName] || LucideIcons.Flame;
    return <Icon {...props} />;
  };

  useEffect(() => {
    if (!data) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.gsap-cta-pop', 
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [data]);

  if (!data) return null;

  const ctaBtnText =
    isFounders || isExecutives || /apply\s*now.*confidential/i.test(data?.btnText || '')
      ? 'Apply now 1:1 Elite coaching'
      : data?.btnText;

  return (
    <section className="cta-section" id="apply" ref={sectionRef}>
      <div className="container">
        
        <div className="cta-master-card gsap-cta-pop">
          
          <div className="cta-founder-wrap">
             <img src={portraitSrc} alt="Founder Perspective" className="cta-founder-img" />
             
             <div className="cta-3d-floating-icon float-3d">
                {renderIcon(data.icon || 'flame')}
             </div>
          </div>

          <div className="cta-text-side">
            <div className="cta-status-badge glass-pill">
              <span className="live-dot"></span> {data.badge?.toUpperCase() || "7 SPOTS REMAINING FOR Q2"}
            </div>

            <h2 className="cta-h2" dangerouslySetInnerHTML={{ __html: data.titleHtml || data.title }} />
            
            <p className="cta-body" dangerouslySetInnerHTML={{ __html: data.body }} />

            <div className="cta-cta-block">
              <h3 className="cta-h3" dangerouslySetInnerHTML={{ __html: data.subHeadingHtml || data.subHeading || "You don't just answer. <span class=\"text-primary\">You lead.</span>" }} />
              
              <div className="cta-button-group">
                <a href="#application-form" className="btn-yellow-3d">
                  {ctaBtnText} <LucideIcons.ArrowRight size={20} />
                </a>
                <p className="cta-microcopy">
                  <LucideIcons.ShieldCheck size={14} /> 100% Confidential · Response in 48h
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default CTASection;
