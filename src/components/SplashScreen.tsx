import React, { useState } from 'react';
import { AuthModal } from './AuthModal';

interface SplashScreenProps {
  onStartJourney: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStartJourney }) => {
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-between p-6 overflow-hidden bg-gradient-to-b from-[#020617] via-[#0f172a] to-[#0f131d]">
      {/* Background Image & Atmospheric Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1600"
          alt="Premium travel backdrop"
          className="w-full h-full object-cover opacity-40 scale-105 transition-transform duration-10000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f131d]/60 to-[#0f131d]" />
      </div>

      {/* Atmospheric Glowing Orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-[#2dd4bf]/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-blue-900/20 rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Top Spacer */}
      <div className="w-full h-12" />

      {/* Central Content Canvas */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-md text-center my-auto animate-float">
        {/* Central Travel Icon Graphic */}
        <div className="mb-8 relative">
          <div className="w-40 h-40 md:w-52 md:h-52 rounded-full glass-panel flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(45,212,191,0.2)]">
            <span className="material-symbols-outlined text-[80px] text-[#57f1db] opacity-90">
              travel_explore
            </span>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-2 bg-[#57f1db]/30 blur-lg rounded-full" />
        </div>

        {/* Brand Identity */}
        <div className="space-y-3 mb-10">
          <h1 className="font-sora text-4xl md:text-5xl font-extrabold tracking-tight text-glow text-white">
            VoyaAI
          </h1>
          <p className="font-geist text-base text-[#bacac5] max-w-[300px] mx-auto opacity-90 leading-relaxed">
            Your personal intelligence for seamless global horizons.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-4 px-4">
          <button
            onClick={() => setShowAuthModal(true)}
            className="w-full glass-panel text-white py-4 px-8 rounded-full font-sora font-semibold text-base shadow-xl hover:bg-white/15 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group border border-white/15"
          >
            <span>Begin Your Journey</span>
            <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">
              east
            </span>
          </button>

          <button
            onClick={() => setShowAuthModal(true)}
            className="w-full py-2 text-sm text-[#bacac5] hover:text-[#57f1db] transition-colors font-medium"
          >
            Already have an itinerary? <span className="underline">Sign In</span>
          </button>

          <div className="flex items-center justify-center gap-2 font-mono-code text-xs text-[#859490] pt-2">
            <span className="material-symbols-outlined text-[18px] text-[#57f1db]">verified_user</span>
            <span>PREMIUM TRAVEL INTELLIGENCE</span>
          </div>
        </div>
      </div>

      {/* Decorative Footer */}
      <div className="relative z-10 flex flex-col items-center gap-2 pb-6 opacity-70">
        <div className="w-0.5 h-10 bg-gradient-to-b from-white/40 to-transparent rounded-full" />
        <span className="font-mono-code text-[10px] tracking-widest uppercase text-[#bacac5]">
          Explore More
        </span>
      </div>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </main>
  );
};
