import React from 'react';
import { NavTab } from '../types';

interface BottomNavProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onSelectTab }) => {
  if (currentTab === 'splash') return null;

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-[#0f131d]/90 backdrop-blur-2xl border-t border-white/5 px-4 pb-6 pt-2 flex justify-around items-center rounded-t-2xl shadow-[0_-4px_24px_rgba(0,0,0,0.4)]">
      {/* Explore Tab */}
      <button
        onClick={() => onSelectTab('explore')}
        className={`flex flex-col items-center justify-center py-1 px-3 transition-all duration-300 active:scale-90 ${
          currentTab === 'explore' ? 'text-[#57f1db]' : 'text-[#bacac5] hover:text-white'
        }`}
      >
        <span className={`material-symbols-outlined text-2xl ${currentTab === 'explore' ? 'material-symbols-filled' : ''}`}>
          explore
        </span>
        <span className="font-mono-code text-[11px] mt-1 font-medium tracking-tight">Explore</span>
      </button>

      {/* AI Plan Tab */}
      <button
        onClick={() => onSelectTab('plan')}
        className={`flex flex-col items-center justify-center py-1 px-4 rounded-xl transition-all duration-300 active:scale-90 ${
          currentTab === 'plan'
            ? 'bg-[#2dd4bf]/15 text-[#57f1db] border border-[#2dd4bf]/30 shadow-[0_0_15px_rgba(45,212,191,0.2)]'
            : 'text-[#bacac5] hover:text-white'
        }`}
      >
        <span className="material-symbols-outlined text-2xl material-symbols-filled">
          auto_awesome
        </span>
        <span className="font-mono-code text-[11px] mt-1 font-bold tracking-tight">AI Plan</span>
      </button>

      {/* Saved Tab */}
      <button
        onClick={() => onSelectTab('saved')}
        className={`flex flex-col items-center justify-center py-1 px-3 transition-all duration-300 active:scale-90 ${
          currentTab === 'saved' ? 'text-[#57f1db]' : 'text-[#bacac5] hover:text-white'
        }`}
      >
        <span className={`material-symbols-outlined text-2xl ${currentTab === 'saved' ? 'material-symbols-filled' : ''}`}>
          bookmark
        </span>
        <span className="font-mono-code text-[11px] mt-1 font-medium tracking-tight">Saved</span>
      </button>

      {/* Profile Tab */}
      <button
        onClick={() => onSelectTab('profile')}
        className={`flex flex-col items-center justify-center py-1 px-3 transition-all duration-300 active:scale-90 ${
          currentTab === 'profile' ? 'text-[#57f1db]' : 'text-[#bacac5] hover:text-white'
        }`}
      >
        <span className={`material-symbols-outlined text-2xl ${currentTab === 'profile' ? 'material-symbols-filled' : ''}`}>
          person
        </span>
        <span className="font-mono-code text-[11px] mt-1 font-medium tracking-tight">Profile</span>
      </button>
    </nav>
  );
};
