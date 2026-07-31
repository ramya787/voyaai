import React, { useState } from 'react';
import { TripItinerary } from '../types';

interface ItineraryDetailViewProps {
  trip: TripItinerary;
  onBack: () => void;
  onToggleSave: (tripId: string) => void;
  onOpenBookingModal: (hotelName: string, price: string) => void;
  onEditTripWithAI: (tripId: string, prompt: string) => void;
}

export const ItineraryDetailView: React.FC<ItineraryDetailViewProps> = ({
  trip,
  onBack,
  onToggleSave,
  onOpenBookingModal,
  onEditTripWithAI,
}) => {
  const [expandedDay, setExpandedDay] = useState<number>(1);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editPrompt, setEditPrompt] = useState('');
  const [isSaved, setIsSaved] = useState<boolean>(!!trip.isSaved);

  const handleSaveToggle = () => {
    setIsSaved(!isSaved);
    onToggleSave(trip.id);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editPrompt.trim()) {
      onEditTripWithAI(trip.id, editPrompt);
      setShowEditModal(false);
      setEditPrompt('');
    }
  };

  return (
    <div className="pt-16 pb-36 max-w-7xl mx-auto px-4 md:px-8 space-y-10 animate-in fade-in duration-500">
      {/* Top Header Navigation */}
      <div className="flex justify-between items-center py-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#bacac5] hover:text-white transition-colors glass-panel px-4 py-2 rounded-full border border-white/10"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          <span className="font-geist text-sm font-medium">Back to Explore</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: trip.title, text: trip.subtitle, url: window.location.href });
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert('Itinerary link copied to clipboard!');
              }
            }}
            className="p-2.5 rounded-full glass-panel text-[#bacac5] hover:text-[#57f1db] transition-colors border border-white/10"
            title="Share Itinerary"
          >
            <span className="material-symbols-outlined text-xl">share</span>
          </button>
          <button
            onClick={handleSaveToggle}
            className={`p-2.5 rounded-full glass-panel transition-all border border-white/10 ${
              isSaved ? 'text-[#57f1db] border-[#57f1db]/40' : 'text-[#bacac5] hover:text-white'
            }`}
            title={isSaved ? 'Saved to collection' : 'Save Itinerary'}
          >
            <span className={`material-symbols-outlined text-xl ${isSaved ? 'material-symbols-filled' : ''}`}>
              bookmark
            </span>
          </button>
        </div>
      </div>

      {/* Hero Header Banner */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[380px] md:min-h-[440px] flex items-end border border-white/10">
        <img
          src={trip.coverImage}
          alt={trip.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f131d] via-[#0f131d]/50 to-transparent" />

        <div className="relative z-10 p-6 md:p-10 space-y-4 w-full">
          {/* Tag Badges */}
          <div className="flex flex-wrap gap-2">
            <span className="bg-[#2dd4bf] text-black font-sora font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
              AI CURATED
            </span>
            {trip.tags?.map((tag, idx) => (
              <span
                key={`tag-${tag}-${idx}`}
                className="bg-black/40 backdrop-blur-md text-[#57f1db] border border-[#2dd4bf]/30 font-mono-code text-xs px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div>
            <span className="font-mono-code text-xs font-semibold text-[#57f1db] uppercase tracking-widest">
              {trip.location}, {trip.country}
            </span>
            <h1 className="font-sora text-3xl md:text-5xl font-extrabold text-white tracking-tight mt-1">
              {trip.title}
            </h1>
            <p className="font-geist text-base md:text-lg text-[#bacac5] max-w-2xl mt-2">
              {trip.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Est. Budget */}
        <div className="bg-[#171c25] rounded-2xl p-5 border border-white/5 space-y-1">
          <div className="flex items-center gap-2 text-[#57f1db]">
            <span className="material-symbols-outlined text-xl">payments</span>
            <span className="font-mono-code text-xs uppercase font-bold text-[#859490]">
              Est. Budget
            </span>
          </div>
          <p className="font-sora text-2xl font-bold text-white">{trip.budget}</p>
          <p className="font-mono-code text-xs text-[#bacac5]">{trip.budgetTier}</p>
        </div>

        {/* Weather Forecast */}
        <div className="bg-[#171c25] rounded-2xl p-5 border border-white/5 space-y-1">
          <div className="flex items-center gap-2 text-[#ffb690]">
            <span className="material-symbols-outlined text-xl">wb_sunny</span>
            <span className="font-mono-code text-xs uppercase font-bold text-[#859490]">
              Weather
            </span>
          </div>
          <p className="font-sora text-2xl font-bold text-white">{trip.weatherTemp}</p>
          <p className="font-mono-code text-xs text-[#bacac5]">{trip.weatherDesc}</p>
        </div>

        {/* Recommended Stay */}
        <div className="bg-[#171c25] rounded-2xl p-5 border border-white/5 space-y-1">
          <div className="flex items-center gap-2 text-[#57f1db]">
            <span className="material-symbols-outlined text-xl">hotel</span>
            <span className="font-mono-code text-xs uppercase font-bold text-[#859490]">
              Stay
            </span>
          </div>
          <p className="font-sora text-2xl font-bold text-white">{trip.stayType}</p>
          <p className="font-mono-code text-xs text-[#bacac5]">{trip.stayRating}</p>
        </div>

        {/* Transport Recommended */}
        <div className="bg-[#171c25] rounded-2xl p-5 border border-white/5 space-y-1">
          <div className="flex items-center gap-2 text-[#57f1db]">
            <span className="material-symbols-outlined text-xl">directions_car</span>
            <span className="font-mono-code text-xs uppercase font-bold text-[#859490]">
              Transport
            </span>
          </div>
          <p className="font-sora text-2xl font-bold text-white">{trip.transportRecommended}</p>
          <p className="font-mono-code text-xs text-[#bacac5]">Optimal Route</p>
        </div>
      </div>

      {/* Main Grid: Day-by-Day Journey & Side Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (2 Cols): Day-by-Day Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-sora text-2xl font-bold text-white flex items-center gap-3">
              <span className="material-symbols-outlined text-[#57f1db]">calendar_month</span>
              <span>Your Daily Journey</span>
            </h2>
            <span className="font-mono-code text-xs text-[#859490]">
              {trip.days?.length || 0} Days Planned
            </span>
          </div>

          <div className="space-y-4">
            {trip.days?.map((day) => {
              const isExpanded = expandedDay === day.dayNumber;
              return (
                <div
                  key={day.dayNumber}
                  className="bg-[#171c25] rounded-2xl overflow-hidden border border-white/5 shadow-lg transition-all"
                >
                  {/* Day Header Trigger */}
                  <button
                    onClick={() => setExpandedDay(isExpanded ? 0 : day.dayNumber)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-[#1b2029] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl horizon-gradient-bg text-black font-sora font-extrabold flex items-center justify-center text-lg shrink-0 shadow-md">
                        D{day.dayNumber}
                      </div>
                      <div>
                        <h3 className="font-sora text-xl font-bold text-white">{day.title}</h3>
                        <p className="font-geist text-sm text-[#bacac5]">{day.subtitle || day.description}</p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-[#57f1db] transition-transform duration-300">
                      {isExpanded ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  {/* Day Content */}
                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 space-y-6 border-t border-white/5 animate-in fade-in duration-300">
                      <p className="font-geist text-sm text-[#dee2f0] leading-relaxed">
                        {day.description}
                      </p>

                      {/* Timeline Activities */}
                      <div className="space-y-4 pl-3 border-l-2 border-[#2dd4bf]/30">
                        {day.activities?.map((activity, idx) => (
                          <div key={activity.id || `activity-d${day.dayNumber}-${idx}-${activity.title}`} className="relative pl-6 space-y-2 group">
                            {/* Dot */}
                            <div className="absolute -left-[19px] top-1 w-3 h-3 rounded-full bg-[#2dd4bf] ring-4 ring-[#171c25]" />

                            <div className="flex justify-between items-start">
                              <h4 className="font-sora font-semibold text-white text-base flex items-center gap-2">
                                <span className="material-symbols-outlined text-[#57f1db] text-lg">
                                  {activity.icon || 'star'}
                                </span>
                                <span>{activity.title}</span>
                              </h4>
                              {activity.time && (
                                <span className="font-mono-code text-xs text-[#57f1db] bg-[#2dd4bf]/10 px-2 py-0.5 rounded border border-[#2dd4bf]/20">
                                  {activity.time}
                                </span>
                              )}
                            </div>

                            <p className="font-geist text-sm text-[#bacac5]">{activity.description}</p>

                            {activity.image && (
                              <div className="mt-2 h-40 rounded-xl overflow-hidden border border-white/10 max-w-md">
                                <img
                                  src={activity.image}
                                  alt={activity.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column (1 Col): Interactive Side Widgets */}
        <div className="space-y-6">
          {/* Nearby Gems */}
          <div className="bg-[#171c25] rounded-2xl p-6 border border-white/5 space-y-4">
            <h3 className="font-sora text-lg font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#57f1db]">explore</span>
              <span>Nearby Gems</span>
            </h3>

            <div className="space-y-3">
              {trip.nearbyGems?.map((gem, idx) => (
                <div key={gem.id || `gem-${idx}-${gem.name}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#1b2029] transition-colors">
                  <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-white/10">
                    <img src={gem.image} alt={gem.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{gem.name}</h4>
                    <span className="font-mono-code text-xs text-[#57f1db] block">{gem.distance}</span>
                    <span className="font-geist text-[11px] text-[#859490]">{gem.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Food Pairings */}
          <div className="bg-[#171c25] rounded-2xl p-6 border border-white/5 space-y-4">
            <h3 className="font-sora text-lg font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ffb690]">restaurant</span>
              <span>AI Culinary & Wine Pairings</span>
            </h3>

            <div className="space-y-3">
              {trip.foodPairings?.map((food, idx) => (
                <div key={food.id || `food-${idx}-${food.dish}`} className="p-3 bg-[#1b2029] rounded-xl border border-white/5 space-y-1">
                  <h4 className="font-sora font-semibold text-white text-sm flex items-center justify-between">
                    <span>{food.dish}</span>
                    <span className="font-mono-code text-xs text-[#ffb690]">{food.drink}</span>
                  </h4>
                  <p className="font-geist text-xs text-[#bacac5]">{food.recommendation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hotel Suggestions */}
          <div className="bg-[#171c25] rounded-2xl p-6 border border-white/5 space-y-4">
            <h3 className="font-sora text-lg font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-[#57f1db]">apartment</span>
              <span>Recommended Stays</span>
            </h3>

            <div className="space-y-4">
              {trip.hotelSuggestions?.map((hotel, idx) => (
                <div key={hotel.id ? `hotel-${hotel.id}-${idx}` : `hotel-${idx}-${hotel.name}`} className="bg-[#1b2029] rounded-xl overflow-hidden border border-white/10 space-y-3 p-3">
                  <div className="h-32 rounded-lg overflow-hidden relative">
                    <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono-code text-[#57f1db]">
                      {hotel.rating}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-sora font-bold text-white text-base">{hotel.name}</h4>
                    <p className="font-mono-code text-xs text-[#bacac5]">{hotel.location}</p>
                  </div>
                  <div className="flex justify-between items-center pt-1 border-t border-white/5">
                    <span className="font-sora font-bold text-white text-sm">{hotel.pricePerNight || '$450/night'}</span>
                    <button
                      onClick={() => onOpenBookingModal(hotel.name, hotel.pricePerNight || '$450/night')}
                      className="horizon-gradient-bg text-black font-sora font-bold text-xs px-3 py-1.5 rounded-lg hover:brightness-110 active:scale-95 transition-all"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button: Edit Plan with AI */}
      <div className="fixed bottom-24 right-6 z-40">
        <button
          onClick={() => setShowEditModal(true)}
          className="horizon-gradient-bg text-black font-sora font-bold px-6 py-3.5 rounded-full shadow-[0_0_25px_rgba(45,212,191,0.5)] flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-xl material-symbols-filled">
            auto_awesome
          </span>
          <span>Tweak Plan with AI</span>
        </button>
      </div>

      {/* Edit Trip Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in">
          <div className="glass-panel w-full max-w-lg rounded-2xl p-6 md:p-8 space-y-4 relative border border-white/10">
            <button
              onClick={() => setShowEditModal(false)}
              className="absolute top-4 right-4 text-[#859490] hover:text-white"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="space-y-1">
              <h2 className="font-sora text-2xl font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-[#57f1db] material-symbols-filled">
                  auto_awesome
                </span>
                <span>Adjust Itinerary</span>
              </h2>
              <p className="font-geist text-sm text-[#bacac5]">
                How would you like VoyaAI to modify &quot;{trip.title}&quot;?
              </p>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4 pt-2">
              <textarea
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                placeholder="e.g. Add 2 more days, focus on vegetarian dining, and include more outdoor hiking trails."
                rows={4}
                className="w-full bg-[#171c25] border border-white/10 rounded-xl p-4 text-white font-geist text-sm focus:outline-none focus:ring-2 focus:ring-[#57f1db]/50 resize-none"
              />

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="w-1/2 py-3 glass-panel text-[#bacac5] font-sora font-medium text-sm rounded-xl hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 horizon-gradient-bg text-black font-sora font-bold text-sm rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-lg"
                >
                  Regenerate Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
