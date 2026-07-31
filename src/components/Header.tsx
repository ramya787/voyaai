import React from 'react';
import { NavTab, UserProfile } from '../types';

interface HeaderProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  userProfile: UserProfile;
  notificationsCount: number;
  onOpenNotifications: () => void;
  onToggleDarkMode?: () => void;
  isDarkMode?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  userProfile,
  notificationsCount,
  onOpenNotifications,
}) => {
  if (currentTab === 'splash') return null;

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0f131d]/80 backdrop-blur-xl border-b border-white/5 shadow-lg">
      <div className="flex justify-between items-center px-4 md:px-8 py-3 w-full max-w-7xl mx-auto">
        {/* Left: User Avatar & Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onSelectTab('profile')}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#2dd4bf]/30 hover:scale-105 transition-transform cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]"
            title="View Profile"
          >
            <img
              src={userProfile.avatarUrl}
              alt={userProfile.name}
              className="w-full h-full object-cover"
            />
          </button>
          <button
            onClick={() => onSelectTab('explore')}
            className="flex items-center gap-1 text-left focus:outline-none group"
          >
            <span className="font-sora text-2xl font-bold text-[#57f1db] tracking-tight group-hover:opacity-90 transition-opacity">
              VoyaAI
            </span>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-[#bacac5] text-sm font-medium">
          <button
            onClick={() => onSelectTab('explore')}
            className={`transition-colors hover:text-[#57f1db] ${currentTab === 'explore' ? 'text-[#57f1db] font-semibold' : ''}`}
          >
            Explore
          </button>
          <button
            onClick={() => onSelectTab('plan')}
            className={`transition-colors hover:text-[#57f1db] ${currentTab === 'plan' ? 'text-[#57f1db] font-semibold' : ''}`}
          >
            AI Plan
          </button>
          <button
            onClick={() => onSelectTab('saved')}
            className={`transition-colors hover:text-[#57f1db] ${currentTab === 'saved' ? 'text-[#57f1db] font-semibold' : ''}`}
          >
            Saved
          </button>
          <button
            onClick={() => onSelectTab('profile')}
            className={`transition-colors hover:text-[#57f1db] ${currentTab === 'profile' ? 'text-[#57f1db] font-semibold' : ''}`}
          >
            Profile
          </button>
        </nav>

        {/* Right: Notifications & Quick Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-full text-[#bacac5] hover:bg-[#252a34] hover:text-[#57f1db] transition-colors active:scale-95 focus:outline-none"
            aria-label="Notifications"
          >
            <span className="material-symbols-outlined text-2xl">notifications</span>
            {notificationsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#ec6a06] rounded-full ring-2 ring-[#0f131d] animate-pulse" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
