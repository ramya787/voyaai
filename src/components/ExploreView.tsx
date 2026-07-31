import React, { useState } from 'react';
import {
  FEATURED_DESTINATIONS,
  RECENT_SEARCHES,
  TRENDING_NOW,
} from '../data/initialData';
import { TripItinerary } from '../types';

interface ExploreViewProps {
  userName: string;
  onOpenPlannerWithPrompt: (promptText: string) => void;
  onSelectTrip: (tripId: string) => void;
  allTrips: TripItinerary[];
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  userName,
  onOpenPlannerWithPrompt,
  onSelectTrip,
  allTrips,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onOpenPlannerWithPrompt(searchQuery);
    }
  };

  const categories = [
    { name: 'Beach', icon: 'beach_access' },
    { name: 'Mountains', icon: 'terrain' },
    { name: 'Adventure', icon: 'hiking' },
    { name: 'Heritage', icon: 'account_balance' },
    { name: 'Luxury', icon: 'diamond' },
    { name: 'Budget', icon: 'savings' },
  ];

  return (
    <div className="pt-20 pb-32 max-w-7xl mx-auto px-4 md:px-8 space-y-10 animate-in fade-in duration-500">
      {/* Hero Greeting & AI Search */}
      <section className="space-y-4">
        <div>
          <h1 className="font-sora text-3xl md:text-4xl font-bold text-white tracking-tight">
            Where to next, {userName.split(' ')[0]}?
          </h1>
          <p className="font-geist text-base text-[#bacac5] mt-1">
            Your AI-powered journey starts with a single thought.
          </p>
        </div>

        {/* AI Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative group mt-6">
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-5 text-[#57f1db] text-2xl pointer-events-none">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Where do you want to go? e.g. 7 days in Amalfi Coast"
              className="w-full h-16 pl-14 pr-36 rounded-2xl bg-[#171c25] border border-white/10 focus:ring-2 focus:ring-[#57f1db]/50 focus:border-[#57f1db] transition-all font-geist text-base text-white placeholder:text-[#859490]/60 shadow-lg"
            />
            <button
              type="submit"
              className="absolute right-2 px-6 py-3 rounded-xl horizon-gradient-bg text-black font-sora font-semibold text-sm flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-md"
            >
              <span>Plan with AI</span>
              <span className="material-symbols-outlined text-base material-symbols-filled">
                auto_awesome
              </span>
            </button>
          </div>
        </form>
      </section>

      {/* Category Grid */}
      <section className="overflow-x-auto hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
        <div className="flex gap-4 py-2">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => {
                setSelectedCategory(cat.name === selectedCategory ? 'All' : cat.name);
                onOpenPlannerWithPrompt(`Plan a ${cat.name.toLowerCase()} getaway`);
              }}
              className="flex flex-col items-center gap-2 min-w-[84px] group focus:outline-none"
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all border border-white/5 ${
                  selectedCategory === cat.name
                    ? 'bg-[#2dd4bf] text-black shadow-[0_0_15px_rgba(45,212,191,0.4)] scale-105'
                    : 'bg-[#252a34] text-[#57f1db] group-hover:bg-[#2dd4bf]/20 group-hover:scale-105'
                }`}
              >
                <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
              </div>
              <span className="font-mono-code text-xs text-[#bacac5] group-hover:text-white transition-colors">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="font-sora text-2xl font-semibold text-white">Featured Destinations</h2>
          <button
            onClick={() => onOpenPlannerWithPrompt('Show me top featured global destinations')}
            className="text-[#57f1db] text-sm font-medium hover:underline underline-offset-4"
          >
            See all
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-4">
          {FEATURED_DESTINATIONS.map((dest) => (
            <div
              key={dest.id}
              onClick={() => {
                // If we match an existing trip, select it, otherwise open AI planner for this destination
                const matchingTrip = allTrips.find((t) =>
                  t.title.toLowerCase().includes(dest.name.toLowerCase()) ||
                  t.location.toLowerCase().includes(dest.name.toLowerCase())
                );
                if (matchingTrip) {
                  onSelectTrip(matchingTrip.id);
                } else {
                  onOpenPlannerWithPrompt(`Create a luxury itinerary for ${dest.name}, ${dest.location}`);
                }
              }}
              className="relative min-w-[280px] md:min-w-[320px] h-[380px] rounded-2xl overflow-hidden group cursor-pointer shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-white/10"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f131d] via-[#0f131d]/20 to-transparent" />

              {/* Tag Badge */}
              <div className="absolute top-4 right-4 bg-[#2dd4bf]/20 backdrop-blur-md rounded-full px-3 py-1 text-[#57f1db] text-xs font-semibold border border-[#2dd4bf]/30">
                {dest.tag}
              </div>

              {/* Info Overlay */}
              <div className="absolute bottom-6 left-6 right-6 space-y-1">
                <p className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#57f1db]">
                  {dest.location}
                </p>
                <h3 className="text-white font-sora text-2xl font-bold">{dest.name}</h3>
                <div className="flex items-center gap-2 text-white/90 pt-1">
                  <span className="material-symbols-outlined text-sm text-[#ffb690] material-symbols-filled">
                    star
                  </span>
                  <span className="text-sm font-medium">
                    {dest.rating} ({dest.reviews})
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bento Grid: Recent Searches & Trending Now */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Searches */}
        <div className="bg-[#171c25] rounded-2xl p-6 border border-white/5 shadow-inner">
          <h3 className="font-sora text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#57f1db]">history</span>
            <span>Recent Searches</span>
          </h3>

          <div className="space-y-3">
            {RECENT_SEARCHES.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenPlannerWithPrompt(`Plan my trip to ${item.title}`)}
                className="flex items-center justify-between p-4 bg-[#1b2029] rounded-xl hover:bg-[#252a34] transition-colors cursor-pointer group border border-white/5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#2dd4bf]/10 flex items-center justify-center text-[#57f1db]">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{item.title}</h4>
                    <p className="text-xs text-[#bacac5] font-mono-code mt-0.5">{item.dates}</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[#859490] group-hover:text-[#57f1db] transition-transform group-hover:translate-x-1">
                  chevron_right
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Now */}
        <div className="bg-[#171c25] rounded-2xl p-6 border border-white/5 shadow-inner">
          <h3 className="font-sora text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#ffb690] material-symbols-filled">
              local_fire_department
            </span>
            <span>Trending Now</span>
          </h3>

          <div className="space-y-4">
            {TRENDING_NOW.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenPlannerWithPrompt(`Detailed itinerary for ${item.title}`)}
                className="flex gap-4 items-center cursor-pointer group hover:bg-[#1b2029] p-2 rounded-xl transition-colors"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1">
                  <span
                    className={`text-[10px] font-mono-code font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                      item.badgeColor === 'secondary'
                        ? 'text-[#ffb690] bg-[#ec6a06]/20 border-[#ec6a06]/30'
                        : 'text-[#57f1db] bg-[#2dd4bf]/20 border-[#2dd4bf]/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                  <h4 className="font-semibold text-white mt-1 group-hover:text-[#57f1db] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#bacac5] font-mono-code">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Planner Banner */}
      <section className="relative rounded-2xl overflow-hidden min-h-[220px] shadow-2xl border border-white/10">
        <div className="absolute inset-0 horizon-gradient opacity-95" />
        <div className="relative z-10 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="font-sora text-2xl md:text-3xl font-bold text-white">
              Let AI design your dream escape.
            </h2>
            <p className="text-[#bacac5] font-geist text-base">
              Tell us your mood, budget, and vibe—we&apos;ll do the rest.
            </p>
          </div>
          <button
            onClick={() => onOpenPlannerWithPrompt('I want a custom personalized trip')}
            className="bg-[#2dd4bf] text-black font-sora font-bold px-8 py-3.5 rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all shrink-0"
          >
            Start Planning
          </button>
        </div>
      </section>
    </div>
  );
};
