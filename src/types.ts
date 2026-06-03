/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Destination {
  id: string;
  title: string;
  subtitle: string;
  country: string;
  category: "all" | "spiritual" | "tradition" | "luxe" | "aventure";
  categoryLabel: string;
  image: string;
  description: string;
  highlights: string[];
  duration: string;
  priceEstimate: string;
  bestSeason: string;
  coordinates: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  trip: string;
  image?: string;
}

export interface CustomActivity {
  time: string;
  title: string;
  description: string;
  location: string;
}

export interface ItineraryDay {
  dayNumber: number;
  theme: string;
  morningActivity: string;
  afternoonActivity: string;
  eveningActivity: string;
  diningTip: string;
}

export interface PremiumHotel {
  name: string;
  hotelType: string;
  description: string;
  exclusiveBenefit: string;
}

export interface AIItinerary {
  title: string;
  tagline: string;
  customSummary: string;
  days: ItineraryDay[];
  exclusiveHotels: PremiumHotel[];
  connoisseurTips: string[];
  estimatedVipPrice: string;
}

export interface PlannerQuery {
  destinationId: string;
  durationDays: number;
  travelStyle: string; // "contemplative" | "active" | "exclusive" | "spiritual"
  season: string;
  specialWishes: string;
  travelerCount: number;
}
