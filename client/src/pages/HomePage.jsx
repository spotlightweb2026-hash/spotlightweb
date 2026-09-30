import React from 'react';
import HomeHero from '../components/home/HomeHero';
import TheSkillSection from '../components/home/TheSkillSection';
import JourneySection from '../components/home/JourneySection';
import ImpactPillarsSection from '../components/home/ImpactPillarsSection';
import VisionQuoteSection from '../components/home/VisionQuoteSection';
import HowIShowUpSection from '../components/home/HowIShowUpSection';
import ThisIsForYouSection from '../components/home/ThisIsForYouSection';
import RealBreakthroughsSection from '../components/home/RealBreakthroughsSection';
import StudentTestimonialsSection from '../components/home/StudentTestimonialsSection';
import YourFirstStepSection from '../components/home/YourFirstStepSection';
import ClarityCallBookingSection from '../components/home/ClarityCallBookingSection';
import Footer from '../components/layout/Footer';

const HomePage = () => {
  return (
    <div className="home-page min-h-screen bg-slate-950 flex flex-col flex-1 overflow-x-hidden">
      {/* 1. Hero Section with Video Background & Logo Marquee */}
      <HomeHero />

      {/* 2. The #1 Skill Nobody Ever Taught You Section */}
      <TheSkillSection />

      {/* 3. The Journey (6 Life Phases) Section */}
      <JourneySection />

      {/* 4. Impact Pillars (Your Career, Business, Relationships) */}
      <ImpactPillarsSection />

      {/* 5. Vision Quote Section with Ravisha Cutout */}
      <VisionQuoteSection />

      {/* 6. How I Show Up Section (Practical, Passionate, Proven) */}
      <HowIShowUpSection />

      {/* 7. This Is For You If... (10 Points Checklist & Clarity Call Banner) */}
      <ThisIsForYouSection />

      {/* 8. Real People. Real Breakthroughs Section */}
      <RealBreakthroughsSection />

      {/* 9. Student Stories / Testimonials ("See What My Students Are Saying") */}
      <StudentTestimonialsSection />

      {/* 10. Your First Step Starts Here And It's FREE */}
      <YourFirstStepSection />

      {/* 11. Clarity Call Booking & Let's Grow Together Social Bar */}
      <ClarityCallBookingSection />

      {/* 12. Global Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
