import React from 'react';
import Skeleton from '../ui/Skeleton';

const DashboardSkeleton = () => {
  return (
    <div className="dashboard-skeleton space-y-16 py-8">
      {/* Header Actions Skeleton */}
      <div className="flex flex-col items-center text-center gap-6 pb-12 border-b border-slate-100">
        <div className="space-y-4">
          <Skeleton width="400px" height="48px" className="mx-auto" />
          <Skeleton width="600px" height="24px" className="mx-auto" />
        </div>
        <Skeleton width="180px" height="50px" borderRadius="12px" />
      </div>

      {/* Intelligence Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton width="100px" height="12px" />
              <Skeleton width="60px" height="32px" />
            </div>
            <Skeleton width="48px" height="48px" borderRadius="12px" />
          </div>
        ))}
      </div>

      {/* Table Skeleton */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[450px]">
        <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
          <div className="space-y-2">
            <Skeleton width="220px" height="28px" />
            <Skeleton width="280px" height="12px" />
          </div>
          <Skeleton width="100px" height="36px" borderRadius="8px" />
        </div>

        <div className="p-10 space-y-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <Skeleton width="48px" height="48px" borderRadius="12px" />
                <div className="space-y-2">
                  <Skeleton width="150px" height="20px" />
                  <Skeleton width="120px" height="10px" />
                </div>
              </div>
              <Skeleton width="100px" height="24px" borderRadius="20px" />
              <div className="flex gap-3">
                <Skeleton width="40px" height="40px" borderRadius="12px" />
                <Skeleton width="40px" height="40px" borderRadius="12px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardSkeleton;
