export type TourismType =
  | "Historical"
  | "Cultural"
  | "Beach"
  | "Adventure"
  | "Medical & Therapeutic"
  | "Religious"
  | "Nature & Relaxation";

export interface Attraction {
  name: string;
  eraOrType: string;
  description: string;
}

export interface GalleryPlate {
  id: string;
  title: string;
  caption: string;
  kind: "photo" | "architectural-plate";
  imageUrl?: string;
  focalPosition?: string;
  plateVariant?:
    | "giza-geometry"
    | "giza-museum"
    | "luxor-hypostyle"
    | "luxor-thebes-map"
    | "aswan-philae"
    | "aswan-nubia"
    | "cairo-citadel"
    | "cairo-muizz"
    | "alexandria-pharos"
    | "alexandria-library"
    | "abu-simbel-sun"
    | "abu-simbel-nasser"
    | "siwa-shali"
    | "siwa-salt-lakes"
    | "fayoum-falls"
    | "fayoum-whales"
    | "sinai-reef"
    | "sinai-catherine";
}

export interface Destination {
  id: string;
  name: string;
  arabicSubtitle: string;
  region: string;
  tagline: string;
  heroImage?: string;
  artworkVariant?: "siwa" | "fayoum" | "sinai";
  isFeatured: boolean;
  isHiddenGem: boolean;
  tourismTypes: TourismType[];
  description: string;
  culturalHistory: string;
  attractions: Attraction[];
  activities: string[];
  visitingInfo: {
    bestSeason: string;
    recommendedStay: string;
    gettingAround: string;
    etiquetteTip: string;
  };
  gallery: GalleryPlate[];
}

export interface ItineraryDay {
  day: string;
  title: string;
  schedule: string;
}

export interface TripPackage {
  id: string;
  title: string;
  destinationId: string;
  destinationName: string;
  image?: string;
  artworkVariant?: "fayoum";
  duration: string;
  durationDays: number;
  priceUsd: number;
  groupType: string;
  tourismTypes: TourismType[];
  shortSummary: string;
  description: string;
  placesIncluded: string[];
  activities: string[];
  includedServices: {
    guide: string;
    accommodation: string;
    transportation: string;
    mealsAndPasses: string;
  };
  itinerary: ItineraryDay[];
  meetingPoint: string;
  bestMonths: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  password: string;
  preferredInterest?: TourismType;
}

export interface BookingRecord {
  bookingRef: string;
  createdAt: string;
  tripId: string;
  tripTitle: string;
  destinationId: string;
  destinationName: string;
  duration: string;
  fullName: string;
  email: string;
  phone: string;
  travelDate: string;
  adults: number;
  children: number;
  hotelTier: "Heritage Boutique" | "5-Star Nile Luxury" | "Eco-Lodge Retreat";
  guideLanguage: "English" | "Arabic" | "French" | "Spanish" | "German";
  airportTransfer: boolean;
  specialRequests: string;
  pricePerAdult: number;
  totalUsd: number;
  isCustomTrip?: boolean;
}

export interface AiRecommendationResponse {
  summary: string;
  customTip: string;
  recommendedDestinations: Array<{ id: string; reason: string }>;
  recommendedTrips: Array<{ id: string; reason: string }>;
}

export type AppRoute =
  | { view: "login" }
  | { view: "signup" }
  | { view: "home" }
  | { view: "destinations"; initialFilter?: TourismType | "All" }
  | { view: "destination-detail"; destinationId: string }
  | { view: "trips"; initialDestination?: string }
  | { view: "trip-detail"; tripId: string }
  | { view: "customize" }
  | { view: "ai-planner" }
  | { view: "booking-form"; tripId: string; customDraft?: Partial<BookingRecord> }
  | { view: "booking-confirmation"; bookingRef: string }
  | { view: "my-bookings" };
