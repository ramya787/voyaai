export interface Activity {
  id?: string;
  time?: string;
  title: string;
  description: string;
  category?: 'dining' | 'sightseeing' | 'relaxation' | 'adventure' | 'transport' | 'culture';
  icon?: string;
  image?: string;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  subtitle?: string;
  description: string;
  tags?: string[];
  activities: Activity[];
}

export interface FoodPairing {
  dish: string;
  drink: string;
  recommendation: string;
  icon?: string;
}

export interface NearbyGem {
  name: string;
  distance: string;
  category: string;
  image: string;
}

export interface HotelSuggestion {
  id: string;
  name: string;
  rating: string;
  location: string;
  image: string;
  pricePerNight?: string;
  verified: boolean;
  amenities?: string[];
  description?: string;
}

export interface TravelLeg {
  from: string;
  to: string;
  mode: 'flight' | 'car' | 'ferry' | 'train';
  duration: string;
}

export interface TravelRoute {
  legs: TravelLeg[];
  badge?: string;
  totalDistance?: string;
}

export interface TripItinerary {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  country: string;
  duration: string;
  budget: string;
  budgetTier: string;
  weatherTemp: string;
  weatherDesc: string;
  stayType: string;
  stayRating: string;
  transportRecommended: string;
  coverImage: string;
  tags: string[];
  days: ItineraryDay[];
  foodPairings: FoodPairing[];
  nearbyGems: NearbyGem[];
  travelRoute: TravelRoute;
  hotelSuggestions: HotelSuggestion[];
  isSaved?: boolean;
  category?: 'European' | 'Island Life' | 'Adventure' | 'Cultural' | 'Luxury';
  createdAt?: string;
}

export interface UserPreferences {
  interests: string[];
  dietary: string[];
  accommodation: string[];
  currency: string;
  notificationsEnabled: boolean;
  darkMode: boolean;
}

export interface UserProfile {
  name: string;
  title: string;
  totalTrips: number;
  avatarUrl: string;
  email: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  structuredTrip?: TripItinerary;
}

export type NavTab = 'splash' | 'explore' | 'plan' | 'saved' | 'profile' | 'itinerary-detail';
