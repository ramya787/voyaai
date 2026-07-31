import React, { useState } from 'react';
import { TripItinerary } from '../types';

interface SavedTripsViewProps {
  savedTrips: TripItinerary[];
  onSelectTrip: (tripId: string) => void;
  onToggleSave: (tripId: string) => void;
  onOpenPlanner: () => void;
}

export const SavedTripsView: React.FC<SavedTripsViewProps> = ({
  savedTrips,
  onSelectTrip,
  onToggleSave,
  onOpenPlanner,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All Trips');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = ['All Trips', 'European', 'Island Life', 'Adventure'];

  const filteredTrips = savedTrips.filter((trip) => {
    const matchesCategory =
      activeCategory === 'All Trips' ||
      trip.category === activeCategory ||
      trip.tags?.includes(activeCategory);
    const matchesSearch =
      trip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20 pb-36 max-w-7xl mx-auto px-4 md:px-8 space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-sora text-3xl font-bold text-white tracking-tight">Saved Trips</h1>
          <p className="font-geist text-base text-[#bacac5] mt-1">
            Your personal collection of curated journeys and wishlist escapes.
          </p>
        </div>

        <button
          onClick={onOpenPlanner}
          className="horizon-gradient-bg text-black font-sora font-bold px-6 py-3 rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-xl">add</span>
          <span>Plan New Journey</span>
        </button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveCategory(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-geist font-medium transition-all whitespace-nowrap border ${
                activeCategory === tab
                  ? 'bg-[#2dd4bf] text-black border-[#2dd4bf] font-semibold shadow-[0_0_12px_rgba(45,212,191,0.3)]'
                  : 'glass-panel text-[#bacac5] hover:text-white border-white/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative min-w-[240px]">
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-[#859490] text-xl">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved trips..."
            className="w-full pl-10 pr-4 py-2 bg-[#171c25] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#57f1db]/50 placeholder:text-[#859490]/60"
          />
        </div>
      </div>

      {/* Bento Grid of Saved Trips */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Render Saved Trip Cards */}
        {filteredTrips.map((trip) => (
          <div
            key={trip.id}
            className="bg-[#171c25] rounded-2xl overflow-hidden border border-white/10 shadow-xl group hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Cover Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={trip.coverImage}
                  alt={trip.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171c25] via-transparent to-transparent" />

                {/* Bookmark Badge */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSave(trip.id);
                  }}
                  className="absolute top-3 right-3 p-2 rounded-full glass-panel text-[#57f1db] hover:scale-110 transition-transform"
                  title="Remove from saved"
                >
                  <span className="material-symbols-outlined text-lg material-symbols-filled">
                    bookmark
                  </span>
                </button>

                {/* Tag Badge */}
                <span className="absolute bottom-3 left-4 bg-black/60 backdrop-blur-md text-[#57f1db] font-mono-code text-[11px] font-bold px-3 py-1 rounded-full border border-[#2dd4bf]/30">
                  {trip.tags?.[0] || 'AI Curated'}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-3">
                <span className="font-mono-code text-xs text-[#57f1db] uppercase tracking-wider block">
                  {trip.country} • {trip.duration}
                </span>
                <h3 className="font-sora text-xl font-bold text-white group-hover:text-[#57f1db] transition-colors">
                  {trip.title}
                </h3>
                <p className="font-geist text-xs text-[#bacac5] line-clamp-2">
                  {trip.subtitle}
                </p>

                <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-mono-code text-[#859490] border-t border-white/5">
                  <div>Budget: <span className="text-white font-semibold">{trip.budget}</span></div>
                  <div>Stay: <span className="text-white font-semibold">{trip.stayType}</span></div>
                </div>
              </div>
            </div>

            {/* Card Action */}
            <div className="px-5 pb-5 pt-2">
              <button
                onClick={() => onSelectTrip(trip.id)}
                className="w-full glass-panel text-[#57f1db] font-sora font-semibold text-xs py-3 rounded-xl hover:bg-[#2dd4bf]/20 hover:text-white transition-all flex items-center justify-center gap-2 border border-[#2dd4bf]/30"
              >
                <span>View Detailed Plan</span>
                <span className="material-symbols-outlined text-base">east</span>
              </button>
            </div>
          </div>
        ))}

        {/* Plan New Adventure Dashed Card */}
        <div
          onClick={onOpenPlanner}
          className="rounded-2xl border-2 border-dashed border-[#2dd4bf]/30 hover:border-[#57f1db] bg-[#171c25]/50 hover:bg-[#171c25] p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 min-h-[340px] group"
        >
          <div className="w-16 h-16 rounded-full bg-[#2dd4bf]/10 flex items-center justify-center text-[#57f1db] group-hover:scale-110 transition-transform mb-4 border border-[#2dd4bf]/20">
            <span className="material-symbols-outlined text-3xl">add</span>
          </div>
          <h3 className="font-sora text-xl font-bold text-white">Plan New Adventure</h3>
          <p className="font-geist text-sm text-[#bacac5] max-w-xs mt-2">
            Ask VoyaAI to craft your next customized travel itinerary in seconds.
          </p>
        </div>
      </div>
    </div>
  );
};
