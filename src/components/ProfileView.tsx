import React, { useState } from 'react';
import { UserProfile, UserPreferences } from '../types';

interface ProfileViewProps {
  userProfile: UserProfile;
  userPreferences: UserPreferences;
  onUpdatePreferences: (prefs: UserPreferences) => void;
  onUpdateProfile: (profile: UserProfile) => void;
  onLogout: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  userProfile,
  userPreferences,
  onUpdatePreferences,
  onUpdateProfile,
  onLogout,
}) => {
  const [isEditingPreferences, setIsEditingPreferences] = useState(false);
  const [newInterest, setNewInterest] = useState('');
  const [interests, setInterests] = useState<string[]>(userPreferences.interests);

  const travelHistory = [
    { title: 'Santorini Escape', date: 'June 2023', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=400' },
    { title: 'Kyoto Temples', date: 'November 2023', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=400' },
    { title: 'Paris Hidden Gems', date: 'October 2023', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=400' },
  ];

  const handleAddInterest = () => {
    if (newInterest.trim() && !interests.includes(newInterest.trim())) {
      const updated = [...interests, newInterest.trim()];
      setInterests(updated);
      onUpdatePreferences({ ...userPreferences, interests: updated });
      setNewInterest('');
    }
  };

  const handleRemoveInterest = (item: string) => {
    const updated = interests.filter((i) => i !== item);
    setInterests(updated);
    onUpdatePreferences({ ...userPreferences, interests: updated });
  };

  return (
    <div className="pt-20 pb-36 max-w-4xl mx-auto px-4 md:px-8 space-y-10 animate-in fade-in duration-500">
      {/* Profile Header */}
      <div className="bg-[#171c25] rounded-3xl p-6 md:p-8 border border-white/10 shadow-xl flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
        <div className="relative group cursor-pointer">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#2dd4bf]/40 shadow-xl">
            <img src={userProfile.avatarUrl} alt={userProfile.name} className="w-full h-full object-cover" />
          </div>
          <button
            onClick={() => {
              const url = prompt('Enter image URL for new profile picture:', userProfile.avatarUrl);
              if (url) onUpdateProfile({ ...userProfile, avatarUrl: url });
            }}
            className="absolute bottom-0 right-0 bg-[#2dd4bf] text-black p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
            title="Change photo"
          >
            <span className="material-symbols-outlined text-sm">photo_camera</span>
          </button>
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <h1 className="font-sora text-3xl font-bold text-white">{userProfile.name}</h1>
            <span className="bg-[#2dd4bf]/20 text-[#57f1db] border border-[#2dd4bf]/30 font-mono-code text-xs px-3 py-1 rounded-full w-max mx-auto md:mx-0">
              {userProfile.title}
            </span>
          </div>
          <p className="font-geist text-sm text-[#bacac5]">{userProfile.email}</p>
        </div>

        {/* Quick Stats */}
        <div className="flex gap-4 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 text-center">
          <div>
            <span className="font-sora text-2xl font-bold text-white">{userProfile.totalTrips}</span>
            <span className="font-mono-code text-[11px] text-[#859490] block uppercase">Total Trips</span>
          </div>
          <div>
            <span className="font-sora text-2xl font-bold text-[#57f1db]">4</span>
            <span className="font-mono-code text-[11px] text-[#859490] block uppercase">Saved</span>
          </div>
        </div>
      </div>

      {/* Travel Preferences */}
      <div className="bg-[#171c25] rounded-3xl p-6 md:p-8 border border-white/5 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="font-sora text-xl font-bold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-[#57f1db]">tune</span>
            <span>Travel Preferences & Persona</span>
          </h2>
          <button
            onClick={() => setIsEditingPreferences(!isEditingPreferences)}
            className="text-[#57f1db] text-xs font-mono-code uppercase hover:underline"
          >
            {isEditingPreferences ? 'Done' : 'Edit Preferences'}
          </button>
        </div>

        {/* Interests & Hobbies Tags */}
        <div className="space-y-3">
          <label className="font-mono-code text-xs text-[#bacac5] uppercase tracking-wider block">
            Favorite Experiences & Hobbies
          </label>

          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <span
                key={interest}
                className="bg-[#1b2029] text-white border border-white/10 px-3.5 py-1.5 rounded-full font-geist text-sm flex items-center gap-2"
              >
                <span>{interest}</span>
                {isEditingPreferences && (
                  <button
                    onClick={() => handleRemoveInterest(interest)}
                    className="text-[#859490] hover:text-red-400"
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </div>

          {isEditingPreferences && (
            <div className="flex gap-2 pt-2">
              <input
                type="text"
                value={newInterest}
                onChange={(e) => setNewInterest(e.target.value)}
                placeholder="Add new preference (e.g. Sailing, Michelin Fine Dining)"
                className="bg-[#1b2029] border border-white/10 rounded-xl px-4 py-2 text-white text-sm flex-1 focus:outline-none focus:border-[#57f1db]"
              />
              <button
                onClick={handleAddInterest}
                className="horizon-gradient-bg text-black font-sora font-bold text-xs px-4 py-2 rounded-xl"
              >
                Add
              </button>
            </div>
          )}
        </div>

        {/* Accommodation & Dietary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-white/5">
          <div>
            <label className="font-mono-code text-xs text-[#859490] uppercase block mb-1">
              Preferred Accommodation
            </label>
            <p className="font-geist text-sm text-white">{userPreferences.accommodation.join(', ')}</p>
          </div>
          <div>
            <label className="font-mono-code text-xs text-[#859490] uppercase block mb-1">
              Dietary Requirements
            </label>
            <p className="font-geist text-sm text-white">{userPreferences.dietary.join(', ')}</p>
          </div>
        </div>
      </div>

      {/* Travel History Gallery */}
      <div className="space-y-4">
        <h2 className="font-sora text-xl font-bold text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-[#ffb690]">photo_camera</span>
          <span>Travel Passport & History</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {travelHistory.map((item) => (
            <div key={item.title} className="relative h-44 rounded-2xl overflow-hidden border border-white/10 group">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <span className="font-mono-code text-[10px] text-[#57f1db] block">{item.date}</span>
                <h3 className="font-sora font-bold text-white text-base">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Account Settings & Toggles */}
      <div className="bg-[#171c25] rounded-3xl p-6 border border-white/5 space-y-4">
        <h2 className="font-sora text-lg font-bold text-white mb-2">Account Settings</h2>

        <div className="flex items-center justify-between py-3 border-b border-white/5">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#57f1db]">notifications</span>
            <div>
              <p className="font-sora text-sm font-semibold text-white">Smart Travel Notifications</p>
              <p className="font-geist text-xs text-[#859490]">Flight updates, AI weather alerts, and price drops</p>
            </div>
          </div>
          <button
            onClick={() => onUpdatePreferences({ ...userPreferences, notificationsEnabled: !userPreferences.notificationsEnabled })}
            className={`w-12 h-6 rounded-full transition-colors relative ${userPreferences.notificationsEnabled ? 'bg-[#2dd4bf]' : 'bg-[#252a34]'}`}
          >
            <span className={`block w-5 h-5 rounded-full bg-black transition-transform ${userPreferences.notificationsEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#57f1db]">dark_mode</span>
            <div>
              <p className="font-sora text-sm font-semibold text-white">Nocturne Dark Mode</p>
              <p className="font-geist text-xs text-[#859490]">Eye-safe dark glassmorphic UI</p>
            </div>
          </div>
          <button
            onClick={() => onUpdatePreferences({ ...userPreferences, darkMode: !userPreferences.darkMode })}
            className={`w-12 h-6 rounded-full transition-colors relative ${userPreferences.darkMode ? 'bg-[#2dd4bf]' : 'bg-[#252a34]'}`}
          >
            <span className={`block w-5 h-5 rounded-full bg-black transition-transform ${userPreferences.darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="w-full py-4 glass-panel text-red-400 font-sora font-semibold text-sm rounded-2xl hover:bg-red-500/10 transition-colors flex items-center justify-center gap-2 border border-red-500/20"
      >
        <span className="material-symbols-outlined text-lg">logout</span>
        <span>Sign Out of VoyaAI</span>
      </button>
    </div>
  );
};
