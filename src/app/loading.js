import React from 'react';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF0E6]/90 backdrop-blur-md text-slate-900 font-sans">
      
      {/* Spinner & Logo Center */}
      <div className="relative flex items-center justify-center">
        {/* Outer Animated Glow Ring */}
        <div className="w-20 h-20 rounded-full border-4 border-slate-200/80 border-t-[#f1b438] border-r-[#f1b438] animate-spin shadow-lg shadow-[#f1b438]/20" />

        {/* Inner Pulsing Core */}
        <div className="absolute w-10 h-10 bg-slate-950 rounded-full flex items-center justify-center shadow-md animate-pulse">
          <span className="w-3 h-3 bg-[#f1b438] rounded-full shadow-[0_0_10px_#f1b438]" />
        </div>
      </div>

      {/* Loading Text & Bouncing Dots */}
      <div className="mt-6 flex items-center gap-2">
        <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">
          Loading
        </span>
        
        {/* Animated Dots */}
        <div className="flex gap-1">
          <span className="w-1.5 h-1.5 bg-[#f1b438] rounded-full animate-bounce [animation-delay:-0.3s]" />
          <span className="w-1.5 h-1.5 bg-[#f1b438] rounded-full animate-bounce [animation-delay:-0.15s]" />
          <span className="w-1.5 h-1.5 bg-[#f1b438] rounded-full animate-bounce" />
        </div>
      </div>

      {/* Subtle Bottom Bar */}
      <p className="mt-2 text-[11px] font-medium text-slate-500">
        Please wait a moment
      </p>

    </div>
  );
}