import React from 'react';
import Skeleton from '../ui/Skeleton';

const ServicePageSkeleton = () => {
  return (
    <div className="service-page-skeleton bg-white w-full animate-in-fade">
      {/* Hero Section Skeleton */}
      <section className="curvy-hero py-20 overflow-hidden">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Eyebrow */}
            <Skeleton width="180px" height="32px" borderRadius="999px" />
            
            {/* Headline */}
            <div className="space-y-4">
              <Skeleton width="90%" height="60px" borderRadius="12px" />
              <Skeleton width="70%" height="60px" borderRadius="12px" />
            </div>
            
            {/* Body Text */}
            <div className="space-y-3">
              <Skeleton width="100%" height="20px" />
              <Skeleton width="95%" height="20px" />
              <Skeleton width="80%" height="20px" />
            </div>
            
            {/* Actions */}
            <div className="flex gap-4">
              <Skeleton width="160px" height="56px" borderRadius="999px" />
              <Skeleton width="120px" height="56px" borderRadius="999px" />
            </div>
          </div>
          
          {/* Visual Section */}
          <div className="flex justify-center lg:justify-end">
            <Skeleton width="400px" height="500px" borderRadius="40px" />
          </div>
        </div>
      </section>

      {/* Comparison Section Skeleton */}
      <section className="py-20 bg-slate-50">
        <div className="container space-y-12">
          <div className="flex flex-col items-center space-y-4">
            <Skeleton width="200px" height="24px" />
            <Skeleton width="400px" height="42px" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Skeleton width="100%" height="400px" borderRadius="40px" />
            <Skeleton width="100%" height="400px" borderRadius="40px" />
          </div>
        </div>
      </section>

      {/* Generic Section Skeleton */}
      <section className="py-20">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <Skeleton width="100%" height="450px" borderRadius="40px" />
           <div className="space-y-6">
              <Skeleton width="300px" height="40px" />
              <Skeleton width="100%" height="150px" />
              <Skeleton width="150px" height="50px" borderRadius="999px" />
           </div>
        </div>
      </section>
    </div>
  );
};

export default ServicePageSkeleton;
