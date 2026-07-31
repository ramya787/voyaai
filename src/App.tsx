import React, { useState, useEffect } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  NavTab,
  TripItinerary,
  UserProfile,
  UserPreferences,
} from './types';
import {
  INITIAL_TRIPS,
  INITIAL_USER_PROFILE,
  INITIAL_USER_PREFERENCES,
} from './data/initialData';

import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { SplashScreen } from './components/SplashScreen';
import { ExploreView } from './components/ExploreView';
import { AIPlanView } from './components/AIPlanView';
import { ItineraryDetailView } from './components/ItineraryDetailView';
import { SavedTripsView } from './components/SavedTripsView';
import { ProfileView } from './components/ProfileView';
import { BookingModal } from './components/BookingModal';
import { NotificationModal } from './components/NotificationModal';
import { supabase } from './lib/supabase';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('splash');
  const [trips, setTrips] = useState<TripItinerary[]>(INITIAL_TRIPS);
  const [user, setUser] = useState<User | null>(null);
  const [dataReady, setDataReady] = useState(false);

  const [activeTripId, setActiveTripId] = useState<string>('trip-santorini');
  const [planPrompt, setPlanPrompt] = useState<string>('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [bookingHotel, setBookingHotel] = useState<{ name: string; price: string } | null>(null);

  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [userPreferences, setUserPreferences] = useState<UserPreferences>(INITIAL_USER_PREFERENCES);

  useEffect(() => {
    const loadAccount = async (activeUser: User) => {
      setDataReady(false);
      const [{ data: profile }, { data: savedTrips }] = await Promise.all([
        supabase.from('profiles').select('name, avatar_url, preferences').eq('id', activeUser.id).maybeSingle(),
        supabase.from('trips').select('itinerary').eq('user_id', activeUser.id).order('updated_at', { ascending: false }),
      ]);
      const saved = (savedTrips ?? []).map((row) => row.itinerary as TripItinerary);
      setTrips(saved.length ? saved : INITIAL_TRIPS);
      setUserProfile({
        ...INITIAL_USER_PROFILE,
        name: profile?.name || activeUser.email?.split('@')[0] || 'Traveler',
        email: activeUser.email || '',
        avatarUrl: profile?.avatar_url || INITIAL_USER_PROFILE.avatarUrl,
        totalTrips: saved.length,
      });
      setUserPreferences({ ...INITIAL_USER_PREFERENCES, ...(profile?.preferences || {}) });
      setDataReady(true);
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) void loadAccount(session.user);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) void loadAccount(session.user);
      else setDataReady(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) setCurrentTab('explore');
  }, [user]);

  useEffect(() => {
    if (!user || !dataReady) return;
    void supabase.from('profiles').upsert({
      id: user.id,
      name: userProfile.name,
      avatar_url: userProfile.avatarUrl,
      preferences: userPreferences,
      updated_at: new Date().toISOString(),
    });
  }, [user, dataReady, userProfile, userPreferences]);

  const activeTrip = trips.find((t) => t.id === activeTripId) || trips[0];

  const handleSelectTrip = (tripId: string) => {
    setActiveTripId(tripId);
    setCurrentTab('itinerary-detail');
  };

  const handleOpenPlannerWithPrompt = (promptText: string) => {
    setPlanPrompt(promptText);
    setCurrentTab('plan');
  };

  const handleTripGenerated = (newTrip: TripItinerary) => {
    setTrips((prev) => [newTrip, ...prev]);
    setActiveTripId(newTrip.id);
    setCurrentTab('itinerary-detail');
  };

  const handleToggleSave = (tripId: string) => {
    setTrips((prev) => {
      const trip = prev.find((item) => item.id === tripId);
      if (!trip) return prev;
      const nextTrip = { ...trip, isSaved: !trip.isSaved };
      if (user) {
        if (nextTrip.isSaved) {
          void supabase.from('trips').upsert({ user_id: user.id, id: nextTrip.id, itinerary: nextTrip, updated_at: new Date().toISOString() });
        } else {
          void supabase.from('trips').delete().eq('user_id', user.id).eq('id', nextTrip.id);
        }
      }
      return prev.map((item) => item.id === tripId ? nextTrip : item);
    });
  };

  const handleEditTripWithAI = async (tripId: string, promptText: string) => {
    try {
      const targetTrip = trips.find((t) => t.id === tripId);
      const res = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: targetTrip?.location || 'Santorini',
          prompt: `Modify the trip "${targetTrip?.title}" based on request: ${promptText}`,
        }),
      });
      if (res.ok) {
        const updated: TripItinerary = await res.json();
        updated.id = tripId; // keep same ID
        updated.isSaved = true;
        setTrips((prev) => prev.map((t) => (t.id === tripId ? updated : t)));
      }
    } catch (e) {
      console.error('Failed to regenerate trip:', e);
    }
  };

  const savedTrips = trips.filter((t) => t.isSaved);

  return (
    <div className="min-h-screen bg-[#0f131d] text-[#dee2f0] relative flex flex-col justify-between font-sans selection:bg-[#2dd4bf]/30">
      {/* Header */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        userProfile={userProfile}
        notificationsCount={2}
        onOpenNotifications={() => setShowNotifications(true)}
      />

      {/* Main View Area */}
      <main className="flex-1 w-full">
        {currentTab === 'splash' && (
          <SplashScreen onStartJourney={() => setCurrentTab('explore')} />
        )}

        {currentTab === 'explore' && (
          <ExploreView
            userName={userProfile.name}
            onOpenPlannerWithPrompt={handleOpenPlannerWithPrompt}
            onSelectTrip={handleSelectTrip}
            allTrips={trips}
          />
        )}

        {currentTab === 'plan' && (
          <AIPlanView
            initialPrompt={planPrompt}
            onTripGenerated={handleTripGenerated}
          />
        )}

        {currentTab === 'itinerary-detail' && activeTrip && (
          <ItineraryDetailView
            trip={activeTrip}
            onBack={() => setCurrentTab('explore')}
            onToggleSave={handleToggleSave}
            onOpenBookingModal={(name, price) => setBookingHotel({ name, price })}
            onEditTripWithAI={handleEditTripWithAI}
          />
        )}

        {currentTab === 'saved' && (
          <SavedTripsView
            savedTrips={savedTrips}
            onSelectTrip={handleSelectTrip}
            onToggleSave={handleToggleSave}
            onOpenPlanner={() => setCurrentTab('plan')}
          />
        )}

        {currentTab === 'profile' && (
          <ProfileView
            userProfile={userProfile}
            userPreferences={userPreferences}
            onUpdatePreferences={setUserPreferences}
            onUpdateProfile={setUserProfile}
            onLogout={() => { void supabase.auth.signOut(); setCurrentTab('splash'); }}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav currentTab={currentTab} onSelectTab={setCurrentTab} />

      {/* Notifications Drawer */}
      {showNotifications && (
        <NotificationModal onClose={() => setShowNotifications(false)} />
      )}

      {/* Hotel Booking Modal */}
      {bookingHotel && (
        <BookingModal
          hotelName={bookingHotel.name}
          price={bookingHotel.price}
          onClose={() => setBookingHotel(null)}
          onConfirm={() => setBookingHotel(null)}
        />
      )}
    </div>
  );
}
