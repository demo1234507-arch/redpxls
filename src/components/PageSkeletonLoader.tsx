import React from 'react';

interface PageSkeletonLoaderProps {
  type?: 'service' | 'blog' | 'industry' | 'general';
}

export const PageSkeletonLoader: React.FC<PageSkeletonLoaderProps> = ({ type = 'general' }) => {
  return (
    <div className="w-full min-h-[60vh] py-12 px-4 sm:px-6 max-w-7xl mx-auto animate-pulse space-y-12">
      {/* Skeleton Hero Banner */}
      <div className="space-y-6 text-center max-w-3xl mx-auto">
        {/* Badge Skeleton */}
        <div className="h-7 w-36 bg-red-100/80 rounded-full mx-auto" />
        
        {/* Title Skeleton */}
        <div className="space-y-3">
          <div className="h-10 sm:h-12 bg-slate-200/80 rounded-2xl w-3/4 mx-auto" />
          <div className="h-10 sm:h-12 bg-slate-200/70 rounded-2xl w-1/2 mx-auto" />
        </div>

        {/* Subtitle Skeleton */}
        <div className="space-y-2 pt-2">
          <div className="h-4 bg-slate-200/60 rounded-full w-5/6 mx-auto" />
          <div className="h-4 bg-slate-200/50 rounded-full w-4/6 mx-auto" />
        </div>

        {/* Action Buttons Skeleton */}
        <div className="flex justify-center gap-4 pt-4">
          <div className="h-12 w-40 bg-red-200/80 rounded-2xl" />
          <div className="h-12 w-32 bg-slate-200/80 rounded-2xl" />
        </div>
      </div>

      {type === 'service' && (
        <div className="space-y-12">
          {/* Deliverables Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div key={idx} className="bg-white/80 border border-slate-200/80 p-6 rounded-3xl space-y-4">
                <div className="w-12 h-12 bg-red-100/80 rounded-2xl" />
                <div className="h-6 bg-slate-200/80 rounded-lg w-3/4" />
                <div className="space-y-2">
                  <div className="h-3.5 bg-slate-200/60 rounded-full w-full" />
                  <div className="h-3.5 bg-slate-200/50 rounded-full w-4/5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'blog' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="w-full h-80 bg-slate-200/80 rounded-3xl" />
            <div className="space-y-3">
              <div className="h-8 bg-slate-200/90 rounded-xl w-4/5" />
              <div className="h-4 bg-slate-200/60 rounded-full w-full" />
              <div className="h-4 bg-slate-200/60 rounded-full w-full" />
              <div className="h-4 bg-slate-200/50 rounded-full w-3/4" />
            </div>
          </div>
          <div className="space-y-6 bg-white border border-slate-200 p-6 rounded-3xl h-fit">
            <div className="h-6 bg-slate-200/80 rounded-lg w-1/2" />
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <div className="w-16 h-16 bg-slate-200/80 rounded-xl shrink-0" />
                <div className="space-y-2 w-full">
                  <div className="h-4 bg-slate-200/70 rounded w-5/6" />
                  <div className="h-3 bg-slate-200/40 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'industry' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="bg-white border border-slate-200/80 p-8 rounded-3xl space-y-4 text-center">
                <div className="h-10 bg-slate-200/80 rounded-xl w-1/2 mx-auto" />
                <div className="h-4 bg-slate-200/50 rounded-full w-3/4 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'general' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="bg-white border border-slate-200 p-6 rounded-3xl space-y-4">
              <div className="h-40 bg-slate-200/80 rounded-2xl" />
              <div className="h-6 bg-slate-200/80 rounded-xl w-2/3" />
              <div className="h-4 bg-slate-200/50 rounded-full w-full" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
