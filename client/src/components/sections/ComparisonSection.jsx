import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as LucideIcons from 'lucide-react';


gsap.registerPlugin(ScrollTrigger);

const ComparisonSection = ({ data, slug }) => {
  const sectionRef = useRef(null);

  const isFounders =
    slug === 'founders' ||
    data?.titleHtml?.toLowerCase()?.includes('demo day') ||
    data?.title?.toLowerCase()?.includes('demo day') ||
    (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('founder'));

  const isExecutives =
    slug === 'executives' ||
    data?.titleHtml?.toLowerCase()?.includes('hr workshop') ||
    data?.titleHtml?.toLowerCase()?.includes('executive edge') ||
    (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('executive'));

  const centerImgSrc = isFounders
    ? '/assets/images/foundersimg/Demo Day.png'
    : isExecutives
      ? '/assets/images/executives/executivesWorkshop.png'
      : (data?.centerImgUrl?.startsWith('assets') ? `/${data.centerImgUrl}` : (data?.centerImgUrl || '/assets/images/foundersimg/Demo Day.png'));

  const replaceDrillCopy = (text) =>
    typeof text === 'string'
      ? text.replace(/psychology[-\s]+based\s+drill(s?)/gi, 'Neuro science based drill$1')
      : text;

  const getLeftTraitTitle = (trait) => {
    if (trait.title?.trim()?.toLowerCase() === 'the hesitation trap') {
      return 'Cliched answer';
    }
    return trait.title;
  };

  const leftAnnotationText =
    !isFounders && data?.leftAnnotation?.toLowerCase()?.includes('too much generic noise')
      ? 'Do your answers lack clarity and confidence?'
      : data?.leftAnnotation;

  const getRightTraitTitle = (trait, idx) => {
    if (isFounders && (idx === 2 || trait.title?.toLowerCase()?.includes('investor') || trait.title?.toLowerCase()?.includes('selling'))) {
      return "Investor Q/A Drills";
    }
    return replaceDrillCopy(trait.title);
  };

  const getRightTraitBody = (trait, idx) => {
    if (isFounders && (idx === 2 || trait.title?.toLowerCase()?.includes('investor') || trait.title?.toLowerCase()?.includes('selling'))) {
      return `<span class="text-cursive">Selling your vision.</span> Understanding and applying deep psychology of selling your vision in your conversations.`;
    }
    const titleLower = trait.title?.trim()?.toLowerCase() || '';
    if (titleLower === 'reflections that shape futures') {
      return `If I could change one thing, I'd make mentorship mandatory in schools because every girl deserves a mirror that reflects back her <span class="text-cursive">potential.</span>`;
    }
    if (titleLower === 'the unforgettable answer') {
      return `Make your answer authentic but make it stand out at the same time?`;
    }
    return replaceDrillCopy(trait.bodyHtml || trait.body);
  };

  const renderIcon = (iconName, props = {}) => {
    const normalizedName = iconName
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
    const Icon = LucideIcons[normalizedName] || LucideIcons.HelpCircle;
    return <Icon {...props} />;
  };

  useEffect(() => {
    if (!data) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.gsap-fade',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: ".section-header", start: "top 80%" } }
      );
      gsap.fromTo('.gsap-left',
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, stagger: 0.2, scrollTrigger: { trigger: ".comp-persona-grid", start: "top 70%" } }
      );
      gsap.fromTo('.gsap-right',
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, stagger: 0.2, scrollTrigger: { trigger: ".comp-persona-grid", start: "top 70%" } }
      );
      gsap.fromTo('.gsap-img',
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, scrollTrigger: { trigger: ".persona-center-hub", start: "top 70%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [data]);

  if (!data) return null;

  return (
    <section className="comparison-section" id="comparison" ref={sectionRef}>
      <div className="container">

        <div className="section-header gsap-fade">
          <h2 className="section-h2" dangerouslySetInnerHTML={{ __html: data.titleHtml || data.title }} />
        </div>

        <div className="comp-persona-grid">

          <div className="traits-col left-traits">
            {data.leftTraits?.map((trait, idx) => (
              <div key={idx} className="trait-card gsap-left">
                <div className="trait-info">
                  <h4>{getLeftTraitTitle(trait)}</h4>
                  <p>{trait.body}</p>
                </div>
                <div className="trait-visual">
                  {renderIcon(trait.icon, { className: "main-icon" })}
                  <span className="status-dot bad-x"><LucideIcons.X size={12} strokeWidth={3} /></span>
                </div>
              </div>
            ))}
            <p className="marker-annotation left-note text-cursive">{leftAnnotationText}</p>
          </div>

          <div className="persona-center-hub">
            <div className="visual-glow"></div>
            <div className="vs-pill-float float-3d">VS</div>
            <img src={centerImgSrc} alt="Founder Pose" className="persona-img gsap-img" />
            {data.floatingCenterIcons?.map((icon, idx) => (
              <div key={idx} className={`emoji-3d ${idx === 0 ? 'pos-a' : 'pos-b'} float-3d`}>
                {renderIcon(icon)}
              </div>
            ))}
          </div>

          <div className="traits-col right-traits">
            <div className="recommended-tag pill">RECOMMENDED</div>

            {data.rightTraits?.map((trait, idx) => (
              <div key={idx} className="trait-card gsap-right">
                <div className="trait-visual">
                  {renderIcon(trait.icon, { className: "main-icon" })}
                  <span className="status-dot good-check"><LucideIcons.Check size={12} strokeWidth={3} /></span>
                </div>
                <div className="trait-info">
                  <h4>{getRightTraitTitle(trait, idx)}</h4>
                  <p dangerouslySetInnerHTML={{ __html: getRightTraitBody(trait, idx) }} />
                </div>
              </div>
            ))}

            <p className="marker-annotation right-note text-cursive">{data.rightAnnotation}</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
