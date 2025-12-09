import React, { useState } from 'react';
import { Sparkles, X, Loader2, Shirt } from 'lucide-react';

interface OutfitSectionProps {
  suggestion: string | null;
  loading: boolean;
  onGetSuggestion: () => void;
}

export const OutfitSection: React.FC<OutfitSectionProps> = ({ suggestion, loading, onGetSuggestion }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    if (!suggestion && !loading) {
      onGetSuggestion();
    }
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-10 left-0 w-full px-8 z-30 flex justify-center">
        <button
          onClick={handleClick}
          className="w-full max-w-sm bg-[#1a1a1c] hover:bg-[#252528] text-white border border-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] py-5 px-6 rounded-[2rem] transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-500 to-amber-300 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                {loading ? <Loader2 className="w-5 h-5 text-white animate-spin" /> : <Sparkles className="w-5 h-5 text-white" />}
              </div>
              <div className="flex flex-col items-start">
                  <span className="text-sm font-bold tracking-wide">Vibe Stylist</span>
                  <span className="text-[10px] text-white/50 uppercase tracking-widest">AI Suggestion</span>
              </div>
          </div>
          <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center">
              <Shirt className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
          </div>
        </button>
      </div>

      {/* Modal / Bottom Sheet */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" 
            onClick={handleClose}
          />
          
          {/* Card */}
          <div className="bg-[#18181b] border-t border-white/10 sm:border border-white/10 w-full max-w-md sm:rounded-[2.5rem] rounded-t-[2.5rem] p-8 shadow-2xl relative animate-in slide-in-from-bottom-full duration-500 overflow-hidden">
            {/* Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/10 rounded-full mt-3 sm:hidden" />
            <div className="absolute -top-[20%] -right-[20%] w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="flex justify-between items-center mb-6 relative z-10">
                <div>
                    <h3 className="text-2xl font-light text-white">Daily <span className="font-bold text-orange-400">Look</span></h3>
                    <p className="text-xs text-white/40 uppercase tracking-widest mt-1">Powered by AI</p>
                </div>
                <button 
                  onClick={handleClose}
                  className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors border border-white/5"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
            </div>

            <div className="relative w-full bg-[#121214] rounded-3xl p-6 min-h-[140px] flex items-center justify-center border border-white/5 shadow-inner">
                {loading ? (
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="w-8 h-8 text-orange-400 animate-spin" />
                    <span className="text-gray-500 text-xs tracking-widest uppercase animate-pulse">Designing outfit...</span>
                  </div>
                ) : (
                  <p className="text-gray-300 leading-relaxed font-light text-sm text-center">
                    {suggestion || "Tap the magic button to generate a style for today."}
                  </p>
                )}
            </div>
            
            {!loading && suggestion && (
                 <div className="mt-6 flex justify-center">
                    <button onClick={onGetSuggestion} className="text-xs text-orange-400/70 hover:text-orange-400 transition-colors uppercase tracking-widest border-b border-transparent hover:border-orange-400 pb-0.5">
                        Regenerate
                    </button>
                 </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};