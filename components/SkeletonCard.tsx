import React from 'react';

const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white/30 backdrop-blur-xl rounded-2xl shadow-2xl shadow-pink-500/20 overflow-hidden border border-white/20 animate-pulse">
      {/* Banner Skeleton */}
      <div className="h-36 bg-pink-200/50"></div>
      
      {/* Icon Skeleton */}
      <div className="relative">
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-pink-200/50 rounded-full border-4 border-white/50"></div>
      </div>

      <div className="pt-16 pb-8 px-6 text-center">
        {/* Title Skeleton */}
        <div className="h-8 w-3/4 bg-pink-200/50 rounded-md mx-auto"></div>
        {/* Subtitle Skeleton */}
        <div className="h-5 w-1/2 bg-pink-200/50 rounded-md mx-auto mt-3"></div>

        {/* Stats Skeleton */}
        <div className="mt-6 flex justify-center space-x-8">
          <div className="flex-1">
            <div className="h-8 bg-pink-200/50 rounded-md mx-auto w-3/4"></div>
            <div className="h-4 mt-2 bg-pink-200/50 rounded-md mx-auto w-1/2"></div>
          </div>
          <div className="flex-1">
            <div className="h-8 bg-pink-200/50 rounded-md mx-auto w-3/4"></div>
            <div className="h-4 mt-2 bg-pink-200/50 rounded-md mx-auto w-1/2"></div>
          </div>
        </div>

        {/* Tags Skeleton */}
        <div className="mt-6 flex justify-center space-x-2">
          <div className="h-5 w-16 bg-pink-200/50 rounded-full"></div>
          <div className="h-5 w-16 bg-pink-200/50 rounded-full"></div>
          <div className="h-5 w-16 bg-pink-200/50 rounded-full"></div>
        </div>

        {/* Button Skeleton */}
        <div className="mt-8 h-12 w-full bg-pink-300/50 rounded-xl"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
