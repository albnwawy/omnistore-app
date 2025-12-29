
import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'image' | 'text' | 'card';
}

const Skeleton: React.FC<SkeletonProps> = ({ className = '', variant = 'text' }) => {
  if (variant === 'card') {
    return (
      <div className={`bg-slate-900/40 border border-white/5 rounded-2xl overflow-hidden animate-pulse ${className}`}>
        <div className="aspect-square bg-slate-800" />
        <div className="p-5 space-y-3">
          <div className="h-6 bg-slate-800 rounded-md w-3/4" />
          <div className="h-4 bg-slate-800 rounded-md w-full" />
          <div className="flex justify-between items-center pt-2">
            <div className="h-6 bg-slate-800 rounded-md w-1/3" />
            <div className="h-10 w-10 bg-slate-800 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'image') {
    return <div className={`animate-pulse bg-slate-800 rounded-2xl ${className}`} />;
  }

  return <div className={`animate-pulse bg-slate-800 rounded-md h-4 ${className}`} />;
};

export default Skeleton;
