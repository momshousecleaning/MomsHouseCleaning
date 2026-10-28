import React from 'react';
import { RealisticPhoneCallIcon, RealisticSparklesIcon } from './RealisticIcons';

interface BottomNavProps {
  onCallOrText?: () => void;
  onOpenEstimate?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ onOpenEstimate }) => {
  return (
    <>
      {/* MOBILE FULL QUICK-CONVERSION DOCK (Visible only on mobile screens < 640px) */}
      <div 
        id="mobile-bottom-quick-dock"
        className="fixed bottom-0 inset-x-0 z-50 sm:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200/90 px-3 py-2.5 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] flex items-center gap-2 safe-area-pb"
      >
        <a
          id="btn-mobile-dock-call"
          href="tel:+12103808066"
          className="flex-1 min-h-[46px] rounded-full bg-slate-100 hover:bg-slate-200 text-[#051A24] font-semibold text-xs flex items-center justify-center gap-1.5 border border-slate-300/80 active:scale-[0.98] transition-transform select-none"
        >
          <RealisticPhoneCallIcon className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>(210) 380-8066</span>
        </a>

        <button
          id="btn-mobile-dock-estimate"
          type="button"
          onClick={onOpenEstimate}
          className="flex-1 min-h-[46px] rounded-full bg-[#051A24] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-transform select-none cursor-pointer"
        >
          <RealisticSparklesIcon className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Free Estimate</span>
        </button>
      </div>

      {/* TABLET & DESKTOP FLOATING CORNER PILL (Hidden on mobile phones) */}
      <a
        id="btn-nav-call-or-text-desktop"
        href="tel:+12103808066"
        className="hidden sm:flex fixed bottom-5 right-5 z-50 shadow-2xl items-center gap-2 bg-[#051A24]/90 text-white border border-slate-700/60 backdrop-blur-md px-4 py-2.5 rounded-full text-xs font-semibold hover:scale-105 transition-all duration-200 pointer-events-auto select-none whitespace-nowrap active:scale-95 group"
      >
        <RealisticPhoneCallIcon className="w-4 h-4 text-emerald-400 group-hover:rotate-12 transition-transform" />
        <span>Call or Text: (210) 380-8066</span>
      </a>
    </>
  );
};
