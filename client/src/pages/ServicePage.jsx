import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchServiceBySlug } from '../services/api';
import HeroSection from '../components/sections/HeroSection';
import ComparisonSection from '../components/sections/ComparisonSection';
import PhilosophySection from '../components/sections/PhilosophySection';
import PainPointsSection from '../components/sections/PainPointsSection';
import AuthoritySection from '../components/sections/AuthoritySection';
import CTASection from '../components/sections/CTASection';
import Footer from '../components/layout/Footer';
import ServicePageSkeleton from '../components/skeletons/ServicePageSkeleton';


const ServicePage = () => {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadService = async () => {
      try {
        setLoading(true);
        const res = await fetchServiceBySlug(slug);
        setService(res.data.data);
      } catch (err) {
        console.error("Error loading service:", err);
      } finally {
        setLoading(false);
      }
    };
    loadService();
  }, [slug]);

  return (
    <div className="service-page bg-white flex-1 flex flex-col min-h-dvh">
      <div className="relative z-10 min-h-dvh flex-1 flex flex-col">
        {loading ? (
          <ServicePageSkeleton />
        ) : !service ? (

          <div className="flex-1 flex items-center justify-center bg-white px-4 min-h-[70vh]">
             <div className="text-center space-y-4 px-4">
                <div className="text-dark font-display font-black text-4xl" style={{ color: 'var(--text-dark)' }}>404: Node Missing</div>
                <p className="text-dim font-medium max-w-md mx-auto" style={{ color: 'var(--text-dim)' }}>The requested infrastructure node does not exist in the spotlight network.</p>
                <a href="/" className="inline-block px-8 py-3 bg-royal-blue text-white font-black rounded-full uppercase tracking-widest text-xs" style={{ backgroundColor: 'var(--color-primary)' }}>Return Home</a>
             </div>
          </div>
        ) : (
          <div key={slug} className="animate-in-fade flex flex-col flex-1">
            <HeroSection data={service.hero} slug={slug} />
            <ComparisonSection data={service.comparison} slug={slug} />
            <PhilosophySection data={service.philosophy} slug={slug} />
            <PainPointsSection data={service.painPoints} slug={slug} />
            <AuthoritySection data={service.authority} slug={slug} />
            <CTASection data={service.cta} slug={slug} />
            
            <Footer />
          </div>
        )}
      </div>
    </div>
  );
};

export default ServicePage;
